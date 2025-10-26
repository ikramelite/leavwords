const express = require('express');
const rateLimit = require('express-rate-limit');
const { getSupabaseClient } = require('../supabaseClient');
const db = require('../dbConfig');
const { validateEmail, validatePassword } = require('../utils/validators');

const router = express.Router();

// Minimal brute-force protection for auth endpoints
const authLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_AUTH_WINDOW || (15 * 60 * 1000), 10),
  max: parseInt(process.env.RATE_LIMIT_AUTH_MAX || '50', 10),
  standardHeaders: true,
  legacyHeaders: false,
});

// Sign up with Supabase (email/password) - rely on OTP email (not invite)
router.post('/signup', authLimiter, async (req, res) => {
  const { email, password, name } = req.body;

  if (!validateEmail(email) || !validatePassword(password)) {
    return res.status(400).json({ error: 'Invalid email or password' });
  }

  try {
    const supabase = getSupabaseClient();
    // Use public signUp-like behavior on server as a helper (admin creates user without confirming)
    const { data: signUpData, error } = await supabase.auth.admin.createUser({
      email: email.toLowerCase(),
      password,
      email_confirm: false,
      user_metadata: { name: name || '' },
    });

    if (error) {
      const message = error.message || 'Failed to create user';
      const status = error.status || 400;
      return res.status(status).json({ error: message });
    }

    // Ensure profile row exists
    await db.ensureProfile(signUpData.user.id);

    // Ask client to proceed with OTP verification
    return res.status(201).json({ message: 'Signup successful. Check your email for a 6-digit code.' });
  } catch (err) {
    console.error('Signup error', err);
    return res.status(500).json({ error: 'Failed to create user' });
  }
});

// Login via Supabase: frontend should use supabase-js, but keep a helper for token exchange if needed
router.post('/login', authLimiter, async (req, res) => {
  const { email, password } = req.body;

  if (!validateEmail(email) || !validatePassword(password)) {
    return res.status(400).json({ error: 'Invalid email or password' });
  }

  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.toLowerCase(),
      password,
    });

    if (error || !data?.session) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    if (!data.user.email_confirmed_at) {
      return res.status(403).json({ error: 'Email not verified' });
    }

    // Ensure profile exists
    await db.ensureProfile(data.user.id);

    // Return Supabase access token to be used by frontend
    return res.json({
      token: data.session.access_token,
      user: { id: data.user.id, email: data.user.email },
    });
  } catch (err) {
    console.error('Login error', err);
    return res.status(500).json({ error: 'Failed to login' });
  }
});

// Start password reset
router.post('/forgot-password', authLimiter, async (req, res) => {
  const { email } = req.body;
  if (!validateEmail(email)) {
    return res.status(400).json({ error: 'Invalid email' });
  }
  try {
    const supabase = getSupabaseClient();
    const redirectTo = process.env.PASSWORD_RESET_REDIRECT_TO || 'http://localhost:5173/reset-password';
    const { error } = await supabase.auth.resetPasswordForEmail(email.toLowerCase(), { redirectTo });
    if (error) {
      return res.status(error.status || 400).json({ error: error.message || 'Failed to start password reset' });
    }
    return res.json({ message: 'Password reset email sent' });
  } catch (err) {
    console.error('Forgot password error', err);
    return res.status(500).json({ error: 'Failed to start password reset' });
  }
});

module.exports = router;
