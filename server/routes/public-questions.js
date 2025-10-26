const db = require('../dbConfig');

// Public endpoint to get active questions by API key
// This is called by the exit-intent script on customer websites
module.exports = async function getPublicQuestions(req, res) {
  const apiKey = req.headers['x-feedback-flow-key'] || req.query.api_key;

  const isProd = (process.env.NODE_ENV || '').toLowerCase() === 'production';
  if (!isProd) {
    // eslint-disable-next-line no-console
    console.log('[Public Questions] Request received', apiKey ? '(key present)' : '(missing key)');
  }

  if (!apiKey) {
    console.log('[Public Questions] No API key provided');
    return res.status(401).json({ error: 'Missing API key' });
  }

  try {
    // Find user by API key
    const user = await db.findUserByApiKey(apiKey);
    if (!user) {
      if (!isProd) {
        // eslint-disable-next-line no-console
        console.log('[Public Questions] Invalid API key');
      }
      return res.status(401).json({ error: 'Invalid API key' });
    }

    if (!isProd) {
      // eslint-disable-next-line no-console
      console.log('[Public Questions] User found');
    }

    // Get active questions for this user
    const allQuestions = await db.listQuestions(user.id);
    if (!isProd) {
      // eslint-disable-next-line no-console
      console.log('[Public Questions] Total questions:', allQuestions.length);
    }
    
    const activeQuestions = allQuestions
      .filter(q => q.is_active)
      .map(q => ({
        id: q.id,
        text: q.question_text,
        placeholder: q.placeholder_text,
        type: q.question_type
      }));

    if (!isProd) {
      // eslint-disable-next-line no-console
      console.log('[Public Questions] Returning', activeQuestions.length, 'active questions');
    }
    return res.json(activeQuestions);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('[Public Questions] Error');
    return res.status(500).json({ error: 'Failed to load questions' });
  }
};
