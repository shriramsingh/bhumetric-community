// @ts-check

(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    const ns = /** @type {Record<string, any>} */ (root);
    ns.BhuMetricWeb = ns.BhuMetricWeb || {};
    ns.BhuMetricWeb.domUtils = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  /**
   * @description Safely reads a key from window.localStorage without throwing in restricted webviews.
   * @param {string} key Storage key identifier.
   * @returns {string | null} Stored value or null if unavailable.
   */
  function safeReadStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  /**
   * @description Safely writes a string value to window.localStorage without throwing in private modes.
   * @param {string} key Storage key identifier.
   * @param {string} value Value to persist.
   * @returns {boolean} True when persisted successfully, otherwise false.
   */
  function safeWriteStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch (_) {
      return false;
    }
  }

  /**
   * @description Traverses a nested locale object using a dotted key path (e.g., "home.heroTitle").
   * @param {Record<string, any> | null | undefined} dict Locale dictionary object.
   * @param {string} dottedKey Dotted key string.
   * @returns {string | null} Resolved translation string or null when absent.
   */
  function resolveLocaleValue(dict, dottedKey) {
    if (!dict || !dottedKey) {
      return null;
    }
    const parts = dottedKey.split('.');
    /** @type {any} */
    let current = dict;
    for (let i = 0; i < parts.length; i += 1) {
      if (current && typeof current === 'object' && Object.prototype.hasOwnProperty.call(current, parts[i])) {
        current = current[parts[i]];
      } else {
        return null;
      }
    }
    return typeof current === 'string' ? current : null;
  }

  /**
   * @description Starts HTML5 video playback inside an autoplay-policy safe boundary.
   * @param {HTMLVideoElement | null} videoEl Target video element.
   * @returns {void}
   */
  function playVideoSafely(videoEl) {
    if (!videoEl || typeof videoEl.play !== 'function') {
      return;
    }
    try {
      const promise = videoEl.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(function () {});
      }
    } catch (_) {}
  }

  return Object.freeze({
    safeReadStorage,
    safeWriteStorage,
    resolveLocaleValue,
    playVideoSafely,
  });
});
