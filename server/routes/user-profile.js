const express = require('express');
const { requireAuth } = require('../middlewares/auth');
const db = require('../dbConfig');

const router = express.Router();

// Get user profile
router.get('/profile', requireAuth, async (req, res) => {
  try {
    const profile = await db.getUserProfile(req.user.id);
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    return res.json(profile);
  } catch (err) {
    console.error('Get profile error', err);
    return res.status(500).json({ error: 'Failed to get profile' });
  }
});

// Update user profile
router.put('/profile', requireAuth, async (req, res) => {
  try {
    const { name, last_name, phone, country, address, company_name, occupation_title } = req.body;
    
    const profileData = {
      name,
      last_name,
      phone,
      country,
      address,
      company_name,
      occupation_title
    };

    const updatedProfile = await db.updateUserProfile(req.user.id, profileData);
    return res.json({
      message: 'Profile updated successfully',
      user: updatedProfile
    });
  } catch (err) {
    console.error('Update profile error', err);
    return res.status(500).json({ error: 'Failed to update profile' });
  }
});

// Change password now handled via Supabase reset flow; keep route for 405
router.put('/password', requireAuth, async (req, res) => {
  return res.status(405).json({ error: 'Password change is managed via password reset email.' });
});

module.exports = router;

