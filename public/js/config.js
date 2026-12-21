/* =========================================================
   LearningPath - Public API & Mobile Bridge Configuration
   =========================================================
   Automatically points /api requests to your live Render HTTPS
   backend when running inside the Capacitor Android app.
   ========================================================= */
(function () {
  var isCapacitorNative =
    typeof window !== 'undefined' &&
    (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() ||
      window.location.protocol === 'capacitor:' ||
      window.location.hostname === 'localhost' && window.navigator.userAgent.indexOf('wv') !== -1);

  window.LEARNING_PATH_CONFIG = {
    publicApiUrl: isCapacitorNative ? 'https://learningpath-m83v.onrender.com' : ''
  };

  // Transparently prefix relative "/api/..." fetch calls inside the Android app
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
