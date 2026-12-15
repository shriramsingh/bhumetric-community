// @ts-check

(function (root, factory) {
  const ns = /** @type {Record<string, any>} */ (root).BhuMetricWeb || {};
  const api = factory(ns.config, ns.i18n);
  if (typeof module === 'object' && module && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    /** @type {Record<string, any>} */ (root).BhuMetricWeb = ns;
    ns.mediaPreview = api;
  }
})(
  typeof globalThis !== 'undefined' ? globalThis : this,
  /**
   * @param {typeof import('../constants/config.js')} config
   * @param {typeof import('./I18nController.js')} i18n
   */
  function (config, i18n) {
    /**
     * @description Initializes hero phone preview screen tabs, QR zoom toggle, and lightbox dialog.
     * @returns {void}
     */
    function init() {
      if (typeof document === 'undefined') {
        return;
      }

      const qrPill = document.getElementById('qrZoomPill');
      if (qrPill) {
        qrPill.addEventListener('click', function () {
          qrPill.classList.toggle(config.UI_CLASSES.ZOOMED);
        });
      }

      const phoneImg = /** @type {HTMLImageElement | null} */ (document.getElementById('heroPhoneImg'));
      const phoneTabs = document.querySelectorAll('[data-phone-src]');
      if (phoneImg && phoneTabs.length > 0) {
        phoneTabs.forEach(function (tab) {
          tab.addEventListener('click', function () {
            phoneTabs.forEach(function (item) {
              item.classList.remove(config.UI_CLASSES.ACTIVE);
              item.setAttribute('aria-selected', 'false');
            });
            tab.classList.add(config.UI_CLASSES.ACTIVE);
            tab.setAttribute('aria-selected', 'true');
            phoneImg.src = tab.getAttribute('data-phone-src') || phoneImg.src;
            phoneImg.alt = tab.getAttribute('data-phone-alt') || phoneImg.alt;
          });
        });
      }

      const lightbox = document.getElementById('shotLightbox');
      const lightboxImg = /** @type {HTMLImageElement | null} */ (document.getElementById('lightboxImg'));
      const lightboxTitle = document.getElementById('lightboxTitle');
      const lightboxClose = document.getElementById('lightboxClose');

      /**
       * @description Opens the screenshot preview modal with localized image metadata.
       * @param {string} src Image path or URL.
       * @param {string} title Modal bar title text.
       * @returns {void}
       */
      function openLightbox(src, title) {
        if (!lightbox || !lightboxImg || !lightboxTitle || !src) {
          return;
        }
        lightboxImg.src = src;
        lightboxImg.alt = title;
        lightboxTitle.textContent = title;
        lightbox.classList.add(config.UI_CLASSES.OPEN);
      }

      document.querySelectorAll('[data-lightbox-src]').forEach(function (trigger) {
        trigger.addEventListener('click', function () {
          const src = trigger.getAttribute('data-lightbox-src') || '';
          const fallback = i18n.getText('common.previewFallbackTitle', 'BhuMetric Preview');
          const title = trigger.getAttribute('data-lightbox-title') || fallback;
          openLightbox(src, title);
        });
      });

      if (phoneImg) {
        phoneImg.addEventListener('click', function () {
          const fallback = i18n.getText('common.previewFallbackTitle', 'BhuMetric Preview');
          openLightbox(phoneImg.src, phoneImg.alt || fallback);
        });
      }

      if (lightbox && lightboxClose) {
        lightboxClose.addEventListener('click', function () {
          lightbox.classList.remove(config.UI_CLASSES.OPEN);
        });
        lightbox.addEventListener('click', function (event) {
          if (event.target === lightbox) {
            lightbox.classList.remove(config.UI_CLASSES.OPEN);
          }
        });
      }
    }

    return Object.freeze({ init });
  }
);
