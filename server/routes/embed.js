const express = require('express');
const db = require('../dbConfig');

const router = express.Router();

// Validate domain against allowed list
function isAllowedDomain(origin, allowedDomains) {
  if (!origin) return false;
  if (allowedDomains.length === 0) return false; // In production: empty whitelist blocks
  
  // Extract hostname[:port] and drop any path/query (e.g., https://example.com/path -> example.com)
  const originDomain = origin
    .replace(/^https?:\/\//, '')
    .toLowerCase()
    .split('/')[0];
  // Also get version without port
  const originDomainNoPort = originDomain.replace(/:\d+$/, '');
  
  return allowedDomains.some(allowed => {
    const allowedLower = allowed.toLowerCase();
    // Match exact domain (with or without port)
    return originDomain === allowedLower || 
           originDomainNoPort === allowedLower ||
           originDomain.endsWith('.' + allowedLower) ||
           originDomainNoPort.endsWith('.' + allowedLower);
  });
}

// Allow localhost/127.0.0.1 in development for easier testing
function isLocalDevOrigin(origin) {
  if (!origin) return false;
  const originDomain = origin.replace(/^https?:\/\//, '').toLowerCase();
  const originDomainNoPort = originDomain.replace(/:\d+$/, '');
  return (
    originDomainNoPort === 'localhost' ||
    originDomainNoPort === '127.0.0.1'
  );
}

// Serve dynamic embed script loader
router.get('/:site_key.js', async (req, res) => {
  const { site_key } = req.params;
  const referer = req.get('referer') || req.get('origin') || '';
  const skipDomainCheck = (process.env.NODE_ENV || '').toLowerCase() !== 'production' || String(process.env.DOMAIN_CHECK_OFF).toLowerCase() === 'true';
  
  try {
    const user = await db.findUserBySiteKey(site_key);
    
    if (!user) {
      return res.status(404).type('application/javascript').send('// Invalid site key');
    }

  // Check domain whitelist (disabled in non-production or when DOMAIN_CHECK_OFF=true)
  if (!skipDomainCheck) {
    const allowList = Array.isArray(user.allowed_domains) ? user.allowed_domains : [];
    // Empty list blocks
    if (allowList.length === 0) {
      return res.status(403).type('application/javascript').send('// Domain not authorized');
    }
    if (referer && !isAllowedDomain(referer, allowList)) {
      return res.status(403).type('application/javascript').send('// Domain not authorized');
    }
  }

    // Get user's popup settings
    const settings = await db.getSettings(user.id);
    const showOnEveryPageLoad = settings?.show_on_every_page_load !== false; // Default true

    // Generate the embed loader script
    const loaderScript = `
(function() {
  'use strict';
  
  const SITE_KEY = '${site_key}';
  const PARENT_URL = window.location.href;
  const EMBED_URL = '${req.protocol}://${req.get('host')}/embed-frame?key=' + SITE_KEY + '&parent=' + encodeURIComponent(PARENT_URL);
  const SHOW_ON_EVERY_LOAD = ${showOnEveryPageLoad};
  
  let modalShown = false;
  let exitIntentTriggered = false;
  let iframe = null;

  // Check if already shown
  function shouldShowPopup() {
    if (SHOW_ON_EVERY_LOAD) {
      // Show on every page load - only check if shown in this page session
      return !modalShown;
    } else {
      // Show once per browser session - check sessionStorage
      return !sessionStorage.getItem('feedback_flow_shown_' + SITE_KEY);
    }
  }

  // Preload iframe on page load (hidden)
  function preloadIframe() {
    // Create overlay (hidden)
    const overlay = document.createElement('div');
    overlay.id = 'ff-embed-overlay';
    overlay.style.cssText = \`
      position: fixed; top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0, 0, 0, 0.75);
      backdrop-filter: blur(4px);
      z-index: 999999;
      display: none;
      align-items: center;
      justify-content: center;
    \`;

    // Create iframe
    iframe = document.createElement('iframe');
    iframe.src = EMBED_URL;
    iframe.style.cssText = \`
      background: white;
      border: none;
      border-radius: 4px;
      max-width: 500px;
      width: 100%;
      height: auto;
      min-height: 400px;
      max-height: 90vh;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    \`;

    overlay.appendChild(iframe);

    // Add animations
    const style = document.createElement('style');
    style.textContent = \`
      @keyframes ffFadeIn { from { opacity: 0; } to { opacity: 1; } }
      @keyframes ffSlideUp { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      @keyframes ffFadeOut { from { opacity: 1; } to { opacity: 0; } }
      @media (max-width: 640px) {
        #ff-embed-overlay { padding: 16px; }
      }
    \`;
    document.head.appendChild(style);

    document.body.appendChild(overlay);

    // Listen for close message from iframe
    window.addEventListener('message', function(event) {
      if (event.data.type === 'ff-close') {
        // Only save to sessionStorage if NOT showing on every page load
        if (!SHOW_ON_EVERY_LOAD) {
          sessionStorage.setItem('feedback_flow_shown_' + SITE_KEY, '1');
        }
        overlay.style.animation = 'ffFadeOut 0.3s ease-out';
        setTimeout(() => overlay.remove(), 300);
      } else if (event.data.type === 'ff-resize') {
        iframe.style.height = event.data.height + 'px';
      }
    }, false);
  }

  function showModal() {
    if (!shouldShowPopup()) return;
    if (modalShown) return;
    modalShown = true;
    
    const overlay = document.getElementById('ff-embed-overlay');
    if (overlay) {
      overlay.style.display = 'flex';
      overlay.style.animation = 'ffFadeIn 0.3s ease-out';
      iframe.style.animation = 'ffSlideUp 0.3s ease-out';
    }
  }

  // Desktop exit intent detection (NO DELAY - instant detection)
  function setupDesktopExitIntent() {
    let mouseY = 0;
    let lastMouseY = 0;

    document.addEventListener('mousemove', (e) => {
      lastMouseY = mouseY;
      mouseY = e.clientY;
      const deltaY = lastMouseY - mouseY;
      if (deltaY > 40 && e.clientY < 100 && !exitIntentTriggered) {
        exitIntentTriggered = true;
        showModal();
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (exitIntentTriggered) return;
      const from = e.relatedTarget || e.toElement;
      if (!from || from.nodeName === 'HTML') {
        if (e.clientY <= 10) {
          exitIntentTriggered = true;
          showModal();
        }
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && !exitIntentTriggered) {
        exitIntentTriggered = true;
        showModal();
      }
    });
  }

  // Mobile exit intent detection (NO DELAY - instant detection)
  function setupMobileExitIntent() {
    let scrollData = [];

    window.addEventListener('scroll', () => {
      if (exitIntentTriggered) return;
      const scrollY = window.scrollY;
      scrollData.push({ y: scrollY, time: Date.now() });
      if (scrollData.length > 5) scrollData.shift();
      if (scrollData.length >= 3) {
        const recent = scrollData.slice(-3);
        const change = recent[0].y - recent[recent.length - 1].y;
        const time = recent[recent.length - 1].time - recent[0].time;
        if (change > 100 && time < 300 && scrollY < 50) {
          exitIntentTriggered = true;
          showModal();
        }
      }
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && !exitIntentTriggered) {
        exitIntentTriggered = true;
        showModal();
      }
    });
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    // Preload iframe immediately (hidden) for instant display
    preloadIframe();
    
    // Setup exit intent detection
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      setupMobileExitIntent();
    } else {
      setupDesktopExitIntent();
    }
  }
})();
`;

    res.type('application/javascript').send(loaderScript);
  } catch (err) {
    console.error('Embed script error', err);
    return res.status(500).type('application/javascript').send('// Server error');
  }
});

module.exports = router;
module.exports.isAllowedDomain = isAllowedDomain; // Export for use in other routes

