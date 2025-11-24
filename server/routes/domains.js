const express = require('express');
const db = require('../dbConfig');

const router = express.Router();

// Get allowed domains
router.get('/', async (req, res) => {
  try {
    const user = await db.findUserById(req.user.id);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const domains = user.allowed_domains || [];
    return res.json({ domains: Array.isArray(domains) ? domains : [] });
  } catch (err) {
    console.error('Get domains error', err);
    return res.status(500).json({ error: 'Failed to load domains' });
  }
});

// Update allowed domains
router.put('/', async (req, res) => {
  const { domains } = req.body;
  
  if (!Array.isArray(domains)) {
    return res.status(400).json({ error: 'Domains must be an array' });
  }

  // Validate domain format
  const domainRegex = /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i;
  for (const domain of domains) {
    const cleanDomain = domain.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/$/, '');
    if (cleanDomain && !domainRegex.test(cleanDomain) && cleanDomain !== 'localhost' && !cleanDomain.match(/^localhost:\d+$/)) {
      return res.status(400).json({ error: `Invalid domain format: ${domain}` });
    }
  }

  try {
    const user = await db.findUserById(req.user.id);
    const planTier = require('../utils/plans').normalizePlan(user?.plan_tier);
    const limits = require('../utils/plans').getPlanLimits(planTier);

    const cleanDomains = domains.map(d => d.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/$/, '')).filter(Boolean);

    if (Number.isFinite(limits.domains) && cleanDomains.length > limits.domains) {
      return res.status(402).json({ error: `Your plan allows up to ${limits.domains} domain${limits.domains === 1 ? '' : 's'}. Please upgrade to add more.` });
    }

    await db.updateAllowedDomains(req.user.id, cleanDomains);
    return res.json({ domains: cleanDomains });
  } catch (err) {
    console.error('Update domains error', err);
    return res.status(500).json({ error: 'Failed to update domains' });
  }
});

module.exports = router;

