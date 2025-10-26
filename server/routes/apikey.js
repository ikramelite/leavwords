const express = require('express');
const db = require('../dbConfig');

const router = express.Router();

// Get current API key
router.get('/', async (req, res) => {
  try {
    // Fetch user to retrieve current api_key
    const user = await db.findUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    return res.json({ api_key: user.api_key });
  } catch (err) {
    console.error('API key get error', err);
    return res.status(500).json({ error: 'Failed to get API key' });
  }
});

// Regenerate API key
router.post('/regenerate', async (req, res) => {
  try {
    const newApiKey = await db.regenerateApiKey(req.user.id);
    
    return res.json({ 
      api_key: newApiKey,
      message: 'API key regenerated successfully. Update your website snippet with the new key.' 
    });
  } catch (err) {
    console.error('API key regenerate error', err);
    return res.status(500).json({ error: 'Failed to regenerate API key' });
  }
});

module.exports = router;
