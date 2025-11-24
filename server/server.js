require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const serverless = require('serverless-http');

const authRoutes = require('./routes/auth-unified');
const settingsRoutes = require('./routes/settings-unified');
const feedbackRoutes = require('./routes/feedback-unified');
const questionsRoutes = require('./routes/questions-unified');
const apikeyRoutes = require('./routes/apikey');
const domainsRoutes = require('./routes/domains');
const embedRoutes = require('./routes/embed');
const embedFrameRoutes = require('./routes/embed-frame');
const publicQuestionsRoutes = require('./routes/public-questions');
const publicSettingsRoutes = require('./routes/public-settings');
const userProfileRoutes = require('./routes/user-profile');
const usageRoutes = require('./routes/usage');
const { requireAuth } = require('./middlewares/auth');
const supportTicketsRoutes = require('./routes/support-tickets');
const { feedbackIpLimiter, feedbackKeyLimiter } = require('./middlewares/rateLimiter');
const billing = require('./routes/billing');

const app = express();
// No custom JWT secret required with Supabase Auth

app.use(helmet({
  contentSecurityPolicy: false, // Disable CSP for development
  crossOriginEmbedderPolicy: false,
  crossOriginOpenerPolicy: false,
  originAgentCluster: false,
  frameguard: false, // allow embedding in iframes cross-origin
  crossOriginResourcePolicy: { policy: 'cross-origin' }, // allow scripts/iframe to be loaded cross-origin
}));

// CORS: allow frontend to call API in dev; configurable allowlist in prod
// Include both Vite dev (5173) and Vite preview (4173) by default
const defaultAllowedOrigins = [
  'http://localhost:5173',
  'http://localhost:4173',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:4173',
];

// Support both ALLOWED_ORIGINS (comma-separated) and ALLOWED_ORIGIN (single)
const allowedOriginsEnv =
  process.env.ALLOWED_ORIGINS || process.env.ALLOWED_ORIGIN || '';
const allowedOrigins = allowedOriginsEnv
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

// Dynamic CORS: allow public endpoints from any origin; restrict others in production
app.use((req, res, next) => {
  const isProd = (process.env.NODE_ENV || '').toLowerCase() === 'production';
  const isPublicEndpoint =
    req.path.startsWith('/embed') ||
    req.path.startsWith('/embed-frame') ||
    (req.method === 'POST' && req.path === '/api/feedback') ||
    req.path.startsWith('/api/health');

  const corsOptions = isPublicEndpoint
    ? {
        origin: true, // allow any origin for public resources
        methods: ['GET', 'POST', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'x-feedback-flow-key'],
        credentials: false,
      }
    : {
        origin: (origin, callback) => {
          if (!origin) return callback(null, true);
          if (!isProd) return callback(null, true);
          const allowList = new Set([...defaultAllowedOrigins, ...allowedOrigins]);
          if (allowList.has(origin)) return callback(null, true);
          return callback(new Error('Not allowed by CORS'));
        },
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization', 'x-feedback-flow-key'],
        credentials: false,
      };

  return cors(corsOptions)(req, res, next);
});

// Preflight
app.options('*', cors());
// Webhook must be mounted with raw body BEFORE json parser
app.post('/api/billing/webhook', express.raw({ type: 'application/json' }), billing.webhook);
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: false }));

// Public routes (no authentication required, uses API key)
app.post(
  '/api/feedback',
  feedbackIpLimiter,
  feedbackKeyLimiter,
  feedbackRoutes.handlePublicSubmission,
);

app.get('/api/public/questions', publicQuestionsRoutes);
app.get('/api/public/settings', publicSettingsRoutes);

// Embed script routes (public with domain validation)
app.use('/embed', embedRoutes);
app.use('/embed-frame', embedFrameRoutes);

app.use('/api/auth', authRoutes);
app.use('/api/user', requireAuth, userProfileRoutes);
app.use('/api/settings', requireAuth, settingsRoutes);
app.use('/api/feedback', requireAuth, feedbackRoutes.protectedRouter);
app.use('/api/questions', requireAuth, questionsRoutes);
app.use('/api/apikey', requireAuth, apikeyRoutes);
app.use('/api/domains', requireAuth, domainsRoutes);
app.use('/api/usage', requireAuth, usageRoutes);
app.use('/api/support-tickets', requireAuth, supportTicketsRoutes);
app.use('/api/billing', requireAuth, billing.router);

// Cron reconcile endpoint (no auth, guarded by header)
app.post('/api/billing/cron-reconcile', billing.cronReconcile);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// 404 handler
app.use((req, res) => {
  return res.status(404).json({ error: 'Not found' });
});

// Error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  // eslint-disable-next-line no-console
  console.error(err);
  return res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
module.exports.handler = serverless(app);

