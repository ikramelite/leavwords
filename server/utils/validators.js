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

module.exports = {
  validateEmail,
  validatePassword,
  sanitizeText,
  validateSettings,
  validateFeedback,
};

