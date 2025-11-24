const express = require('express');
const db = require('../dbConfig');
const { validateSettings } = require('../utils/validators');

const router = express.Router();
const { normalizePlan, getPlanLimits } = require('../utils/plans');

router.get('/', async (req, res) => {
  try {
    const settings = await db.getSettings(req.user.id);
    return res.json(settings);
  } catch (err) {
    console.error('Settings get error', err);
    return res.status(500).json({ error: 'Failed to load settings' });
  }
});

router.put('/', async (req, res) => {
  const validation = validateSettings(req.body);
  if (!validation.valid) {
    return res.status(400).json({ error: validation.errors.join(', ') });
  }

  try {
    // Block design customization on Free plan
    const user = await require('../dbConfig').findUserById(req.user.id);
    const planTier = normalizePlan(user?.plan_tier);
    const limits = getPlanLimits(planTier);
    if (!limits.designCustomization) {
      const attemptedDesignKeys = ['primary_color','background_color','text_color','button_color','font_family','popup_border_radius','custom_css'];
      const hasDesignUpdates = attemptedDesignKeys.some((k) => Object.prototype.hasOwnProperty.call(validation.values, k));
      if (hasDesignUpdates) {
        return res.status(402).json({ error: 'Design customization is available on Standard and Business plans. Please upgrade to edit appearance.' });
      }
    }

    // Pass all validated values to the database
    const settings = await db.upsertSettings(req.user.id, validation.values);

    return res.json(settings);
  } catch (err) {
    console.error('Settings update error', err);
    return res.status(500).json({ error: 'Failed to update settings' });
  }
});

module.exports = router;
