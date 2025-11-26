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
    const popupBorderRadius = Number.isFinite(settings?.popup_border_radius)
      ? settings.popup_border_radius
      : 4;

    // Generate the embed loader script
    const loaderScript = `
(function() {
  'use strict';
  
  const SITE_KEY = '${site_key}';
  const PARENT_URL = window.location.href;
  const EMBED_URL = '${req.protocol}://${req.get('host')}/embed-frame?key=' + SITE_KEY + '&parent=' + encodeURIComponent(PARENT_URL);
  const SHOW_ON_EVERY_LOAD = ${showOnEveryPageLoad};
  const POPUP_RADIUS = ${popupBorderRadius};
  
  let modalShown = false;
  let exitIntentTriggered = false;
  let iframe = null;
  const mobileGestureState = {
    touchStartY: null,
    touchStartTime: 0,
    recentSwipeTime: 0,
    popstatePrimed: false,
    popstateUsed: false,
  };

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

  // Preload iframe after page is idle (doesn't block main page load)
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

    // Create iframe with loading="lazy" for deferred loading
    iframe = document.createElement('iframe');
    iframe.src = EMBED_URL;
    iframe.loading = 'lazy';  // Hint browser to defer loading
    iframe.style.cssText = \`
      background: white;
      border: none;
      border-radius: \${POPUP_RADIUS}px;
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

  // Side-edge tracking keeps legacy top detection untouched (Edge-friendly)
  function setupSideEdgeExitIntent() {
    const userAgent = navigator.userAgent || '';
    const baseSideThreshold = 18;
    const edgeSpecificThreshold = 12;
    const sideVelocityTrigger = 25;
    const isEdgeBrowser = /Edg\\//.test(userAgent); // double-escape slash so the client regex sees /Edg\//
    let lastMouseX = null;

    function getLeftThreshold() {
      return isEdgeBrowser ? Math.max(8, edgeSpecificThreshold) : baseSideThreshold;
    }

    function getRightThreshold() {
      return Math.max(0, window.innerWidth - baseSideThreshold);
    }

    document.addEventListener('mousemove', (e) => {
      if (exitIntentTriggered) return;
      const currentX = e.clientX;
      if (typeof currentX !== 'number') return;
      if (lastMouseX === null) {
        lastMouseX = currentX;
        return;
      }
      const deltaX = lastMouseX - currentX;
      lastMouseX = currentX;

      if (deltaX > sideVelocityTrigger && currentX <= getLeftThreshold()) {
        exitIntentTriggered = true;
        showModal();
        return;
      }

      if (deltaX < -sideVelocityTrigger && currentX >= getRightThreshold()) {
        exitIntentTriggered = true;
        showModal();
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (exitIntentTriggered) return;
      const from = e.relatedTarget || e.toElement;
      if (!from || from.nodeName === 'HTML') {
        const clientX = e.clientX;
        if (
          typeof clientX === 'number' &&
          (clientX <= getLeftThreshold() || clientX >= getRightThreshold())
        ) {
          exitIntentTriggered = true;
          showModal();
        }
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
  }

  // Fast upward swipe near the top chrome indicates exit intent
  function setupMobileSwipeExitIntent() {
    const SWIPE_DISTANCE = 120;
    const SWIPE_DURATION = 350;
    const TOP_ZONE = 80;

    function resetTouchState() {
      mobileGestureState.touchStartY = null;
      mobileGestureState.touchStartTime = 0;
    }

    window.addEventListener('touchstart', (e) => {
      if (exitIntentTriggered) return;
      const touch = e.touches[0];
      mobileGestureState.touchStartY = touch.clientY;
      mobileGestureState.touchStartTime = Date.now();
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (exitIntentTriggered || mobileGestureState.touchStartY === null) return;
      const touch = e.touches[0];
      const deltaY = mobileGestureState.touchStartY - touch.clientY;
      const duration = Date.now() - mobileGestureState.touchStartTime;
      if (deltaY > SWIPE_DISTANCE && duration < SWIPE_DURATION) {
        mobileGestureState.recentSwipeTime = Date.now();
        if (touch.clientY < TOP_ZONE) {
          exitIntentTriggered = true;
          showModal();
        }
        resetTouchState();
      }
    }, { passive: true });

    window.addEventListener('touchend', resetTouchState);
    window.addEventListener('touchcancel', resetTouchState);
  }

  // Rapid upward scroll from the bottom portion of the page indicates intent
  function setupMobileScrollVelocityIntent() {
    const BOTTOM_ZONE = 160;
    const VELOCITY_DISTANCE = 180;
    const MIN_VELOCITY = 0.6; // px per ms (~600px/sec)
    let scrollWindow = [];

    window.addEventListener('scroll', () => {
      if (exitIntentTriggered) return;
      const scrollY = window.scrollY;
      const now = Date.now();
      scrollWindow.push({ y: scrollY, time: now });
      if (scrollWindow.length > 6) scrollWindow.shift();

      const first = scrollWindow[0];
      const last = scrollWindow[scrollWindow.length - 1];
      if (!first || !last || last.time === first.time) return;

      const delta = first.y - last.y;
      const timeDiff = last.time - first.time;
      const velocity = delta / timeDiff;
      const docHeight = Math.max(
        document.documentElement ? document.documentElement.scrollHeight : 0,
        document.body ? document.body.scrollHeight : 0
      );
      const maxScroll = Math.max(0, docHeight - window.innerHeight);
      const nearBottom = first.y >= Math.max(0, maxScroll - BOTTOM_ZONE);

      if (nearBottom && delta > VELOCITY_DISTANCE && velocity > MIN_VELOCITY) {
        exitIntentTriggered = true;
        showModal();
      }
    }, { passive: true });
  }

  // Back button interception shows popup before navigation
  function setupMobileBackNavigationIntercept() {
    if (mobileGestureState.popstatePrimed) return;
    if (!window.history || !window.history.pushState) return;
    mobileGestureState.popstatePrimed = true;
    try {
      history.pushState({ __ffExitSentinel: Date.now() }, document.title, window.location.href);
    } catch (err) {
      mobileGestureState.popstatePrimed = false;
      return;
    }

    const handlePopstate = () => {
      if (mobileGestureState.popstateUsed || exitIntentTriggered) {
        window.removeEventListener('popstate', handlePopstate);
        return;
      }
      mobileGestureState.popstateUsed = true;
      window.removeEventListener('popstate', handlePopstate);
      exitIntentTriggered = true;
      showModal();
    };

    window.addEventListener('popstate', handlePopstate);
  }

  // Visibility change + recent upward swipe mimics system navigation gestures
  function setupMobileVisibilityIntent() {
    const RECENT_SWIPE_WINDOW = 800;

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && !exitIntentTriggered) {
        if (
          mobileGestureState.recentSwipeTime &&
          Date.now() - mobileGestureState.recentSwipeTime <= RECENT_SWIPE_WINDOW
        ) {
          exitIntentTriggered = true;
          showModal();
          return;
        }

        // Legacy behavior: still treat any hidden state as exit intent.
        exitIntentTriggered = true;
        showModal();
      }
    });
  }

  // Testing checklist:
  // Desktop: top exit (legacy) still works + left/right edges fire instantly.
  // Edge: verify left gutter with vertical tabs still triggers.
  // Mobile: upward swipe near top, fast pull from bottom, back button, and swipe + minimize (visibilitychange) all show the popup.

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
      setupMobileExitIntent(); // legacy scroll-to-top
      setupMobileSwipeExitIntent();
      setupMobileScrollVelocityIntent();
      setupMobileBackNavigationIntercept();
      setupMobileVisibilityIntent();
    } else {
      setupDesktopExitIntent(); // legacy top detection
      setupSideEdgeExitIntent();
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

