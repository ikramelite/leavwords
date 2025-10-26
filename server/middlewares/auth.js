const { getSupabaseClient } = require('../supabaseClient');

async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
    if (!token) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const supabase = getSupabaseClient();
    // Verify JWT and load user via getUser (admin API)
    const { data: { user }, error } = await supabase.auth.getUser(token);
    if (error || !user) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    // Enforce email confirmation
    const emailConfirmed = !!user.email_confirmed_at;
    if (!emailConfirmed) {
      return res.status(403).json({ error: 'Email not verified' });
    }

    req.user = { id: user.id, email: user.email };
    return next();
  } catch (e) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
}

module.exports = { requireAuth };

