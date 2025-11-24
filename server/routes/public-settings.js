const db = require('../dbConfig');

// Public endpoint to get popup settings by API key
// This is called by the exit-intent script to get behavior settings
module.exports = async function getPublicSettings(req, res) {
  const apiKey = req.headers['x-feedback-flow-key'] || req.query.api_key;
  const isProd = (process.env.NODE_ENV || '').toLowerCase() === 'production';
  if (!isProd) {
    // eslint-disable-next-line no-console
    console.log('[Public Settings] Request received', apiKey ? '(key present)' : '(missing key)');
  }

  if (!apiKey) {
    return res.status(401).json({ error: 'Missing API key' });
  }

  try {
    // Find user by API key
    const user = await db.findUserByApiKey(apiKey);
    if (!user) {
      if (!isProd) {
        // eslint-disable-next-line no-console
        console.log('[Public Settings] Invalid API key');
      }
      return res.status(401).json({ error: 'Invalid API key' });
    }

    // Get settings
    const settings = await db.getSettings(user.id);
    
    // Return only the fields needed by the popup and design
    const publicSettings = {
      close_button_enabled: settings.close_button_enabled || false,
      close_button_behavior: settings.close_button_behavior || 'simple',
      close_button_delay: settings.close_button_delay || 5,
      show_on_every_page_load: settings.show_on_every_page_load !== false,
      // Design
      primary_color: settings.primary_color || '#4F46E5',
      background_color: settings.background_color || '#ffffff',
      text_color: settings.text_color || '#111827',
      button_color: settings.button_color || '#4F46E5',
      font_family: settings.font_family || 'Inter',
      popup_border_radius: settings.popup_border_radius ?? 4,
    };

    if (!isProd) {
      // eslint-disable-next-line no-console
      console.log('[Public Settings] Returning settings');
    }
    return res.json(publicSettings);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('[Public Settings] Error');
    return res.status(500).json({ error: 'Failed to load settings' });
  }
};
