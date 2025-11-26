const express = require('express');
const db = require('../dbConfig');

const router = express.Router();

// Serve the iframe popup content
router.get('/', async (req, res) => {
  const { key } = req.query;
  
  if (!key) {
    return res.status(400).send('Missing site key');
  }

  try {
    const user = await db.findUserBySiteKey(key);
    
    if (!user) {
      return res.status(404).send('Invalid site key');
    }

    // Get user's questions and settings
    const questions = await db.listQuestions(user.id);
    const settings = await db.getSettings(user.id);

    // Very small, defensive sanitizer for custom CSS.
    // Goal: allow normal CSS while preventing obvious attempts to break out of <style> or inject scripts.
    const sanitizeCustomCss = (css) => {
      if (typeof css !== 'string') return '';
      let safe = css;
      // Strip any closing </style> tags that could terminate the style block.
      safe = safe.replace(/<\/style/gi, '');
      // Strip any <script> tags if someone pastes JS instead of CSS.
      safe = safe.replace(/<script/gi, '');
      // As a final guard, remove raw '<' characters to avoid new HTML tags being created.
      safe = safe.replace(/</g, '');
      return safe;
    };

    // Allow preview overrides via query params (does not persist)
    const q = req.query || {};
    const design = {
      primaryColor: (q.primary_color || settings.primary_color || '#4F46E5'),
      backgroundColor: (q.background_color || settings.background_color || '#ffffff'),
      textColor: (q.text_color || settings.text_color || '#111827'),
      buttonColor: (q.button_color || settings.button_color || '#4F46E5'),
      fontFamily: (q.font_family || settings.font_family || 'Inter'),
      // Apply sanitizer to both saved settings and live preview override.
      customCSS: sanitizeCustomCss(q.custom_css || settings.custom_css || ''),
    };

    // Basic sanitizer/escape to safely inject into HTML
    const escapeHtml = (str) => {
      if (typeof str !== 'string') return '';
      return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    };

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Feedback</title>
  ${design.fontFamily && design.fontFamily !== 'Inter' && design.fontFamily !== 'System UI' ? `
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=${design.fontFamily.replace(/ /g, '+')}:wght@400;500;600;700&display=swap" rel="stylesheet">
  ` : ''}
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: '${design.fontFamily}', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      padding: 28px 24px 24px;                /* Reduced padding for tighter layout */
      background: ${design.backgroundColor};
      color: ${design.textColor};
      max-width: 100%;
      overflow-x: hidden;
    }
    .header {
      text-align: left;
      margin-bottom: 28px;
    }
    .emoji {
      font-size: 48px;
      margin-bottom: 10px;
    }
    h2 {
      margin: 0 0 28px;
      font-size: 28px;
      font-weight: 500;
      color: ${design.textColor};
      line-height: 1.3;
      letter-spacing: -0.02em;
      font-family: '${design.fontFamily}', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    .subtitle {
      display: none;
    }
    form {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .questions-container {
      display: flex;
      flex-direction: column;
      gap: 10px;                              /* Reduced spacing between options */
      margin-bottom: 8px;
    }
    /* 
     * Question wrapper - Creates a card-like border around each option
     * Pill-shaped style with rounded corners
     */
    .question-wrapper {
      background: #ffffff;                    /* White background for the card */
      border: 1px solid #9CA3AF;              /* More visible gray border */
      border-radius: 30px;                    /* Rounded pill shape */
      padding: 16px 18px;                     /* Inner spacing for breathing room */
      cursor: pointer;                        /* Indicates clickable area */
    }
    
    /* Hover state - subtle shadow only, no border color change */
    .question-wrapper:hover {
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06); /* Subtle shadow for depth */
    }
    
    /* Active/selected state - when checkbox inside is checked */
    .question-wrapper:has(input:checked) {
      border-color: ${design.primaryColor};   /* Primary color border when selected */
      background: ${design.primaryColor}08;   /* Very light tint of primary color */
    }
    label {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      cursor: pointer;
      font-size: 18px;
      color: ${design.textColor};
      font-weight: 400;                       /* Normal weight for options text */
      line-height: 1.5;
      font-family: '${design.fontFamily}', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    /* Checkbox styling - sized appropriately for the card layout */
    input[type="checkbox"] {
      width: 24px;
      height: 24px;
      cursor: pointer;
      accent-color: ${design.primaryColor};   /* Matches primary color when checked */
      flex-shrink: 0;                         /* Prevents checkbox from shrinking */
      margin-top: 2px;                        /* Aligns checkbox with first line of text */
      border-radius: 4px;
    }
    .label-text {
      flex: 1;
      line-height: 1.5;
    }
    .textarea-label {
      font-size: 22px;
      font-weight: 500;
      color: ${design.textColor};
      margin-bottom: 8px;
      display: block;
      padding-top: 16px;
      margin-top: 16px;
      border-top: 1px solid rgba(0, 0, 0, 0.1);
      font-family: '${design.fontFamily}', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    .textarea-label-optional {
      color: #9CA3AF;
      font-weight: 400;
      font-size: 13px;
    }
    textarea {
      width: 100%;
      min-height: 30px;
      padding: 14px 16px;
      border: 1px solid #E5E7EB;
      border-radius: 3px;
      font-family: inherit;
      font-size: 15px;
      resize: vertical;
      transition: all 0.2s ease;
      line-height: 1.5;
      background: #FFFFFF;
    }
    textarea:focus {
      border-color: ${design.primaryColor};
      outline: none;
      box-shadow: 0 0 0 3px ${design.primaryColor}15;
    }
    textarea::placeholder {
      color: #D1D5DB;
      font-size: 15px;
    }
    button {
      background: ${design.buttonColor};
      color: white;
      padding: 16px 28px;
      border: none;
      border-radius: 4px;
      font-size: 16px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
      width: 100%;
      margin-top: 8px;
    }
    button:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }
    button:active {
      transform: translateY(0);
    }
    button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }
    .status {
      text-align: center;
      font-size: 15px;
      color: #6B7280;
      min-height: 18px;
      margin-top: -5px;
      margin-bottom:5px;
    }
    .status.error {
      color: #EF4444;
    }
    .status.success {
      color: #10B981;
    }
    .muted {
      display: none;
    }
    .branding {
      text-align: center;
      margin-top: 16px;
      padding-top: 12px;
      /*border-top: 1px solid #F3F4F6;*/
      font-size: 11px;
      color: #9CA3AF;
    }
    .branding a {
      color: ${design.primaryColor};
      text-decoration: none;
      font-weight: 500;
    }
    .branding a:hover {
      text-decoration: underline;
    }
    /* Close button - Simple style */
    .close-btn {
      position: absolute;
      top: 16px;
      right: 16px;
      background: none;
      border: none;
      font-size: 24px;
      color: #9CA3AF;
      cursor: pointer;
      padding: 4px 8px;
      line-height: 1;
      font-weight: 400;
      z-index: 10;
      transition: color 0.2s ease;
    }
    .close-btn:hover {
      color: #6B7280;
    }
    /* Loading spinner */
    .spinner {
      width: 14px;
      height: 14px;
      border: 2px solid #ffffff;
      border-top-color: transparent;
      border-radius: 50%;
      animation: spin 0.6s linear infinite;
      display: inline-block;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    
    /* Custom Scrollbar Styling */
    ::-webkit-scrollbar {
      width: 6px;
    }
    ::-webkit-scrollbar-track {
      background: transparent;
    }
    ::-webkit-scrollbar-thumb {
      background: #D1D5DB;
      border-radius: 10px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #9CA3AF;
    }
    /* Firefox scrollbar */
    * {
      scrollbar-width: thin;
      scrollbar-color: #D1D5DB transparent;
    }
    
    /* Mobile Responsive - Enhanced for all devices */
    @media (max-width: 640px) {
      body { 
      /*
        padding: 32px 24px 24px; */
      }
      h2 { 
        font-size: 24px;
        margin-bottom: 24px;
      }
      .header {
        margin-bottom: 24px;
      }
      form {
        gap: 14px;
      }
      .questions-container {
        gap: 8px;                             /* Reduced spacing on mobile */
        margin-bottom: 6px;
      }
      label {
        font-size: 18px;
        gap: 10px;
      }
      input[type="checkbox"] {
        width: 20px;
        height: 20px;
        margin-top: 2px;                      /* Align with text in card */
      }
      /* Slightly smaller padding on mobile for the bordered cards */
      .question-wrapper {
        padding: 14px 16px;
        border-radius: 30px;                  /* Keep pill shape on mobile */
      }
      .textarea-label {
        font-size: 18px;
        margin-bottom: 8px;
        margin-top: 12px;
        padding-top: 12px;
      }
      textarea { 
        min-height: 110px; 
        padding: 12px 14px;
        font-size: 15px;
      }
      textarea::placeholder {
        font-size: 14px;
      }
      button {
        padding: 14px 24px;
        font-size: 15px;
        margin-top: 6px;
      }
      .close-btn {
        top: 12px;
        right: 12px;
        font-size: 22px;
      }
      .branding {
        margin-top: -8px;
        padding-top: 10px;
        font-size: 15px;
      }
    }
    
    /* Extra small devices (iPhone SE, small Android) */
    @media (max-width: 380px) {
      body {
        padding: 28px 20px 20px;
      }
      h2 {
        font-size: 20px;
        margin-bottom: 20px;
      }
      .header {
        margin-bottom: 20px;
      }
      form {
        gap: 12px;
      }
      .questions-container {
        gap: 8px;                             /* Reduced spacing on small screens */
      }
      label {
        font-size: 16px;
        gap: 10px;
      }
      input[type="checkbox"] {
        width: 18px;
        height: 18px;
        margin-top: 1px;                      /* Fine-tune alignment for small screens */
      }
      /* Compact padding for extra small screens */
      .question-wrapper {
        padding: 12px 14px;
        border-radius: 30px;                  /* Keep pill shape on small screens */
      }
      .textarea-label {
        font-size: 16px;
        margin-top: 10px;
        padding-top: 10px;
      }
      textarea {
        min-height: 100px;
        padding: 12px;
        font-size: 14px;
      }
      textarea::placeholder {
        font-size: 13px;
      }
      button {
        padding: 13px 20px;
        font-size: 14px;
      }
      .close-btn {
        top: 10px;
        right: 10px;
        font-size: 20px;
      }
      .branding {
        margin-top: 12px;
        padding-top: 10px;
        font-size: 9px;
      }
    }
    
    /* Landscape orientation for mobile */
    @media (max-width: 900px) and (max-height: 500px) {
      body {
        padding: 24px 28px 20px;
      }
      h2 {
        font-size: 22px;
        margin-bottom: 16px;
      }
      .header {
        margin-bottom: 16px;
      }
      form {
        gap: 10px;
      }
      .questions-container {
        gap: 8px;                             /* Reduced spacing in landscape */
      }
      label {
        font-size: 18px;
      }
      .textarea-label {
        font-size: 18px;
        margin-top: 10px;
        padding-top: 10px;
      }
      textarea {
        min-height: 80px;
      }
      button {
        padding: 12px 24px;
        margin-top: 4px;
      }
      .branding {
        margin-top: 10px;
        padding-top: 8px;
      }
    }
    
    /* Tablet and larger */
    @media (min-width: 641px) and (max-width: 1024px) {
      body {
        padding: 36px 32px 28px;
      }
      h2 {
        font-size: 26px;
      }
      label {
        font-size: 20px;
      }
      .textarea-label {
        font-size: 20px;
      }
    }
    
    /* Custom user CSS (sanitized server-side to prevent breaking out of <style>) */
    ${design.customCSS || ''}
  </style>
</head>
<body style="position: relative;">
  ${settings.close_button_enabled ? `
  <div id="close-btn" class="close-btn">${settings.close_button_behavior === 'delayed' ? settings.close_button_delay || 5 : '×'}</div>
  ` : ''}
  
  <div class="header">
    <h2>Before you go, could you share what made you decide to leave?</h2>
  </div>

  <form id="feedback-form">
    <div class="questions-container">
      ${questions.filter(q => q.is_active).map((q, i) => `
        <div class="question-wrapper" onclick="toggleCheckbox(${i})">
          <label>
            <input type="checkbox" id="q-${i}" name="questions" value="${q.id}" data-text="${escapeHtml(q.question_text)}">
            <span class="label-text">${escapeHtml(q.question_text)}</span>
          </label>
        </div>
      `).join('')}
    </div>

    <label class="textarea-label">What could we do to improve? <span class="textarea-label-optional">(Optional)</span></label>
    <textarea id="comments" placeholder="${escapeHtml(settings.placeholder_text || 'Your feedback is valuable!')}"></textarea>

    <button type="submit">Submit Feedback</button>
    <div class="status" id="status"></div>
  </form>

  <div class="branding">
    Powered by <a href="https://feedback-flow.com" target="_blank">Feedback-Flow</a>
  </div>

  <script>
    const SITE_KEY = '${key}';
    const API_URL = '${req.protocol}://${req.get('host')}/api/feedback';
    // Parent URL might be encoded and may include path/query; we pass it through to backend validator as-is
    const PARENT_URL = new URLSearchParams(window.location.search).get('parent') || document.referrer || '';
    const CLOSE_ENABLED = ${settings.close_button_enabled || false};
    const CLOSE_BEHAVIOR = '${settings.close_button_behavior || 'simple'}';
    const CLOSE_DELAY = ${settings.close_button_delay || 5};

    // Close button functionality
    if (CLOSE_ENABLED) {
      const closeBtn = document.getElementById('close-btn');
      
      if (CLOSE_BEHAVIOR === 'delayed') {
        let countdown = CLOSE_DELAY;
        closeBtn.textContent = countdown;
        closeBtn.style.cursor = 'not-allowed';
        closeBtn.title = 'Wait ' + countdown + ' seconds to close';
        
        const timer = setInterval(() => {
          countdown--;
          
          if (countdown > 0) {
            closeBtn.textContent = countdown;
            closeBtn.title = 'Wait ' + countdown + ' seconds to close';
          } else {
            clearInterval(timer);
            closeBtn.textContent = '×';
            closeBtn.style.cursor = 'pointer';
            closeBtn.title = 'Close';
            
            // Enable clicking
            closeBtn.addEventListener('click', function() {
              window.parent.postMessage({ type: 'ff-close' }, '*');
            });
          }
        }, 1000);
      } else {
        // Simple - immediately clickable
        closeBtn.addEventListener('click', function() {
          window.parent.postMessage({ type: 'ff-close' }, '*');
        });
      }
    }

    function toggleCheckbox(index) {
      const checkbox = document.getElementById('q-' + index);
      if (event.target !== checkbox) {
        checkbox.checked = !checkbox.checked;
      }
    }

    // Auto-resize iframe
    function resizeIframe() {
      const height = document.body.scrollHeight;
      window.parent.postMessage({ type: 'ff-resize', height: height }, '*');
    }

    window.addEventListener('load', resizeIframe);
    new ResizeObserver(resizeIframe).observe(document.body);

    document.getElementById('feedback-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const checkedQuestions = Array.from(document.querySelectorAll('input[name="questions"]:checked'))
        .map(cb => cb.dataset.text)
        .filter(Boolean);
      
      const comments = document.getElementById('comments').value.trim();
      const status = document.getElementById('status');

      if (checkedQuestions.length === 0) {
        status.className = 'status error';
        status.textContent = '⚠️ Please select at least one option';
        resizeIframe();
        return;
      }

      let feedbackContent = '';
      if (checkedQuestions.length > 0) {
        feedbackContent = 'Selected: ' + checkedQuestions.join(', ');
      }
      if (comments) {
        feedbackContent += (feedbackContent ? '\\n\\nComments: ' : '') + comments;
      }

      const submitBtn = e.target.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span style="display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;"><span class="spinner"></span> Submitting...</span>';
      status.className = 'status';
      status.textContent = '';
      resizeIframe();

      try {
        const response = await fetch(API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-feedback-flow-key': SITE_KEY
          },
          body: JSON.stringify({
            content: feedbackContent,
            // Prefer parent page URL sent by loader, fallback to referrer
            page_url: PARENT_URL || document.referrer || window.location.href,
            selected_questions: checkedQuestions
          })
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || 'Submission failed');
        }

        status.className = 'status success';
        status.textContent = '✓ Thank you! Your feedback has been received.';
        submitBtn.textContent = '✓ Submitted';
        submitBtn.style.background = '#10B981';
        resizeIframe();

        setTimeout(() => {
          window.parent.postMessage({ type: 'ff-close' }, '*');
        }, 2000);

      } catch (error) {
        console.error('Submission error:', error);
        status.className = 'status error';
        status.textContent = 'Error: ' + error.message;
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        resizeIframe();
      }
    });
  </script>
</body>
</html>
    `;

    res.type('text/html').send(html);
  } catch (err) {
    console.error('Embed frame error', err);
    return res.status(500).send('Server error');
  }
});

module.exports = router;

