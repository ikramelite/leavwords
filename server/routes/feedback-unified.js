const express = require('express');
const db = require('../dbConfig');
const { validateFeedback } = require('../utils/validators');

const protectedRouter = express.Router();
const { getPlanLimits, normalizePlan } = require('../utils/plans');

protectedRouter.get('/', async (req, res) => {
  try {
    const feedback = await db.listFeedback(req.user.id);
    return res.json(feedback);
  } catch (err) {
    console.error('Feedback list error', err);
    return res.status(500).json({ error: 'Failed to fetch feedback' });
  }
});

// Helper function to validate domain
function isAllowedDomain(origin, allowedDomains) {
  if (!origin) return false;
  if (!allowedDomains || allowedDomains.length === 0) return false; // If no domains set, block all
  
  // Extract hostname[:port] and drop any path/query
  const originDomain = origin
    .replace(/^https?:\/\//, '')
    .toLowerCase()
    .split('/')[0];
  // Also get version without port
  const originDomainNoPort = originDomain.replace(/:\d+$/, '');
  
  return allowedDomains.some(allowed => {
    const allowedLower = allowed.toLowerCase();
    // Match exact domain (with or without port)
    return originDomain === allowedLower || 
           originDomainNoPort === allowedLower ||
           originDomain.endsWith('.' + allowedLower) ||
           originDomainNoPort.endsWith('.' + allowedLower);
  });
}

// Allow localhost/127.0.0.1 in development for easier testing
function isLocalDevOrigin(origin) {
  if (!origin) return false;
  const originDomain = origin.replace(/^https?:\/\//, '').toLowerCase();
  const originDomainNoPort = originDomain.replace(/:\d+$/, '');
  return (
    originDomainNoPort === 'localhost' ||
    originDomainNoPort === '127.0.0.1'
  );
}

async function handlePublicSubmission(req, res) {
  const apiKey = req.headers['x-feedback-flow-key'];
  const skipDomainCheck = (process.env.NODE_ENV || '').toLowerCase() !== 'production' || String(process.env.DOMAIN_CHECK_OFF).toLowerCase() === 'true';

  if (!apiKey) {
    return res.status(401).json({ error: 'Missing API key' });
  }

  const validation = validateFeedback(req.body);
  if (!validation.valid) {
    return res.status(400).json({ error: validation.errors.join(', ') });
  }

  try {
    // Try to find user by API key or site key
    let user = await db.findUserByApiKey(apiKey);
    
    // If not found by API key, try site key
    if (!user) {
      user = await db.findUserBySiteKey(apiKey);
    }
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid key' });
    }

    // Enforce monthly response limits by plan tier
    const planTier = normalizePlan(user.plan_tier);
    const limits = getPlanLimits(planTier);
    if (Number.isFinite(limits.responsesMonthly)) {
      const usedThisMonth = await db.countFeedbackThisMonth(user.id);
      if (usedThisMonth >= limits.responsesMonthly) {
        return res.status(402).json({ error: 'Monthly response limit reached for your plan. Please upgrade to continue collecting responses.' });
      }
    }

  // Validate domain if allowed_domains is set (skip in non-production or when DOMAIN_CHECK_OFF=true)
  // Prefer page_url domain (actual parent page), then fall back to Origin/Referer
  const origin = req.get('origin') || req.get('referer') || '';
  const pageUrlForValidation = (req.body.page_url || '').toString();
  if (!skipDomainCheck) {
    const allowedList = Array.isArray(user.allowed_domains) ? user.allowed_domains : [];
    // In production, an empty whitelist means nothing is allowed
    if (allowedList.length === 0) {
      return res.status(403).json({ error: 'Domain not authorized' });
    }
    // Accept if either the request origin OR the reported page_url domain matches allowlist
    let allowed = false;
    if (pageUrlForValidation && isAllowedDomain(pageUrlForValidation, allowedList)) {
      allowed = true;
    }
    if (!allowed && origin && isAllowedDomain(origin, allowedList)) {
      allowed = true;
    }
    if (!allowed) {
      return res.status(403).json({ error: 'Domain not authorized' });
    }
  }

    // Prefer explicit selected_questions from payload; otherwise, derive from content for backward compatibility
    let selectedQuestions = [];
    if (Array.isArray(req.body.selected_questions) && req.body.selected_questions.length > 0) {
      selectedQuestions = req.body.selected_questions.map((s) => String(s)).filter(Boolean);
    } else {
      const m = validation.values.content.match(/^Selected:\s*(.+?)(?:\n|$)/s);
      if (m && m[1]) {
        selectedQuestions = m[1]
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
      }
    }

    const feedback = await db.createFeedback(user.id, {
      content: validation.values.content,
      page_url: validation.values.page_url,
      selected_questions: selectedQuestions
    });

    return res.status(201).json(feedback);
  } catch (err) {
    console.error('Feedback create error', err);
    return res.status(500).json({ error: 'Failed to submit feedback' });
  }
}

module.exports = {
  protectedRouter,
  handlePublicSubmission,
};
