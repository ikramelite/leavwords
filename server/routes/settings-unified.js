const express = require('express');
const db = require('../dbConfig');
const { validateSettings } = require('../utils/validators');

const router = express.Router();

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
    // Pass all validated values to the database
    const settings = await db.upsertSettings(req.user.id, validation.values);

    return res.json(settings);
  } catch (err) {
    console.error('Settings update error', err);
    return res.status(500).json({ error: 'Failed to update settings' });
  }
});

module.exports = router;
