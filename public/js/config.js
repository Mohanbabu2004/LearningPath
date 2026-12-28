/* =========================================================
   LearningPath - Public API & Mobile Bridge Configuration
   =========================================================
   Automatically routes relative /api requests to your live
   Render HTTPS backend when running inside the Capacitor
   Android app or on static GitHub Pages (*.github.io).
   ========================================================= */
(function () {
  var host = (typeof window !== 'undefined' && window.location && window.location.hostname)
    ? String(window.location.hostname).toLowerCase()
    : '';
  var isCapacitorNative =
    typeof window !== 'undefined' &&
    ((window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) ||
      window.location.protocol === 'capacitor:' ||
      (host === 'localhost' && window.navigator.userAgent.indexOf('wv') !== -1));
  var isGitHubPages = host.endsWith('.github.io');

  window.LEARNING_PATH_CONFIG = {
    publicApiUrl: (isCapacitorNative || isGitHubPages) ? 'https://learningpath-m83v.onrender.com' : ''
  };

  // Transparently prefix relative "/api/..." fetch calls inside Android APK & GitHub Pages
  if (window.LEARNING_PATH_CONFIG.publicApiUrl && typeof window.fetch === 'function') {
    var originalFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      if (typeof input === 'string' && input.indexOf('/api/') === 0) {
        input = window.LEARNING_PATH_CONFIG.publicApiUrl + input;
      }
      return originalFetch(input, init);
    };
  }
})();
