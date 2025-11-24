const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(email) {
  if (typeof email !== 'string') return false;
  return EMAIL_REGEX.test(email.trim().toLowerCase());
}

function validatePassword(password) {
  if (typeof password !== 'string') return false;
  if (password.length < 8 || password.length > 128) return false;
  if (!/[A-Z]/.test(password)) return false;
  if (!/[a-z]/.test(password)) return false;
  if (!/[0-9]/.test(password)) return false;
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return false;
  return true;
}

function sanitizeText(text, { maxLength = 5000 } = {}) {
  if (typeof text !== 'string') return '';
  const trimmed = text.trim();
  return trimmed.slice(0, maxLength);
}

function validateSettings(body) {
  const errors = [];
  const values = {};

  // Only validate survey_question if it's provided
  if (body.survey_question !== undefined) {
    const surveyQuestion = sanitizeText(body.survey_question, { maxLength: 1000 });
    if (!surveyQuestion) {
      errors.push('Survey question is required');
    }
    values.survey_question = surveyQuestion;
  }

  // Only validate placeholder_text if it's provided
  if (body.placeholder_text !== undefined) {
    const placeholderText = sanitizeText(body.placeholder_text, { maxLength: 500 });
    if (!placeholderText) {
      errors.push('Placeholder text is required');
    }
    values.placeholder_text = placeholderText;
  }

  // Handle popup behavior settings (no validation needed, just pass through)
  if (body.close_button_enabled !== undefined) {
    values.close_button_enabled = !!body.close_button_enabled;
  }
  if (body.close_button_behavior !== undefined) {
    values.close_button_behavior = body.close_button_behavior;
  }
  if (body.close_button_delay !== undefined) {
    values.close_button_delay = parseInt(body.close_button_delay) || 5;
  }
  if (body.show_on_every_page_load !== undefined) {
    values.show_on_every_page_load = !!body.show_on_every_page_load;
  }

  // Design fields
  // Accept hex colors like #RRGGBB or #RGB (case-insensitive)
  const isValidColor = (c) => typeof c === 'string' && /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(c.trim());
  if (body.primary_color !== undefined) {
    const val = String(body.primary_color).trim();
    if (!isValidColor(val)) errors.push('primary_color must be a hex color like #4F46E5');
    else values.primary_color = val;
  }
  if (body.background_color !== undefined) {
    const val = String(body.background_color).trim();
    if (!isValidColor(val)) errors.push('background_color must be a hex color');
    else values.background_color = val;
  }
  if (body.text_color !== undefined) {
    const val = String(body.text_color).trim();
    if (!isValidColor(val)) errors.push('text_color must be a hex color');
    else values.text_color = val;
  }
  if (body.button_color !== undefined) {
    const val = String(body.button_color).trim();
    if (!isValidColor(val)) errors.push('button_color must be a hex color');
    else values.button_color = val;
  }
  if (body.font_family !== undefined) {
    const val = sanitizeText(body.font_family, { maxLength: 100 });
    values.font_family = val || 'Inter';
  }
  if (body.popup_border_radius !== undefined) {
    const n = parseInt(body.popup_border_radius, 10);
    if (Number.isNaN(n) || n < 0 || n > 48) {
      errors.push('popup_border_radius must be between 0 and 48');
    } else {
      values.popup_border_radius = n;
    }
  }
  if (body.custom_css !== undefined) {
    const css = sanitizeText(body.custom_css, { maxLength: 10000 });
    values.custom_css = css;
  }

  return {
    valid: errors.length === 0,
    errors,
    values,
  };
}

function validateFeedback(body) {
  const errors = [];
  const content = sanitizeText(body.content, { maxLength: 5000 });
  const pageUrl = sanitizeText(body.page_url, { maxLength: 2048 });

  if (!content) errors.push('Content is required');
  if (!pageUrl) errors.push('Page URL is required');

  return {
    valid: errors.length === 0,
    errors,
    values: {
      content,
      page_url: pageUrl,
    },
  };
}

function validateSupportTicket(body) {
  const errors = [];

  const subject = sanitizeText(body.subject, { maxLength: 200 });
  const message = sanitizeText(body.message, { maxLength: 5000 });
  const category = String(body.category || '').toLowerCase();
  const priority = String(body.priority || '').toLowerCase();

  const allowedCategories = new Set(['issue', 'billing', 'feature', 'other']);
  const allowedPriorities = new Set(['low', 'normal', 'high', 'urgent']);

  if (!subject) errors.push('Subject is required');
  if (!allowedCategories.has(category)) errors.push('Invalid category');
  if (!allowedPriorities.has(priority)) errors.push('Invalid priority');
  if (!message) errors.push('Message is required');

  return {
    valid: errors.length === 0,
    errors,
    values: {
      subject,
      message,
      category,
      priority,
    },
  };
}

module.exports = {
  validateEmail,
  validatePassword,
  sanitizeText,
  validateSettings,
  validateFeedback,
  validateSupportTicket,
};

