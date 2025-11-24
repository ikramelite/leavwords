const rateLimit = require('express-rate-limit');

const feedbackIpLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW || (60 * 1000), 10),
  max: parseInt(process.env.RATE_LIMIT_MAX || '60', 10),
  keyGenerator: (req) => req.ip,
  standardHeaders: true,
  legacyHeaders: false,
});

const feedbackKeyLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_API_KEY_MAX || '300', 10),
  keyGenerator: (req) => req.headers['x-feedback-flow-key'] || 'anonymous',
  standardHeaders: true,
  legacyHeaders: false,
});

const checkoutLimiter = rateLimit({
  windowMs: parseInt(process.env.CHECKOUT_RATE_LIMIT_WINDOW || (5 * 60 * 1000), 10), // 5 minutes
  max: parseInt(process.env.CHECKOUT_RATE_LIMIT_MAX || '10', 10), // 10 requests per window
  keyGenerator: (req) => (req.user?.id ? `user:${req.user.id}` : `ip:${req.ip}`),
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = {
  feedbackIpLimiter,
  feedbackKeyLimiter,
  checkoutLimiter,
};

