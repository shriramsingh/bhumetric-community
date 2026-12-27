// @ts-check

(function (root, factory) {
  const ns = /** @type {Record<string, any>} */ (root).BhuMetricWeb || {};
  const api = factory(ns.config, ns.i18n);
  if (typeof module === 'object' && module && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    /** @type {Record<string, any>} */ (root).BhuMetricWeb = ns;
    ns.controls = api;
  }
})(
  typeof globalThis !== 'undefined' ? globalThis : this,
  /**
   * @param {typeof import('../constants/config.js')} config
   * @param {typeof import('./I18nController.js')} i18n
   */
  function (config, i18n) {
    /**
     * @description Initializes mobile hamburger navigation drawer and smooth back-to-top button.
     * @returns {void}
     */
    function initNavigationAndScroll() {
      const toggleBtn = document.querySelector('.nav-toggle');
      const navLinks = document.querySelector('.nav-links');

      if (toggleBtn && navLinks) {
        toggleBtn.addEventListener('click', function () {
          const isOpen = navLinks.classList.toggle(config.UI_CLASSES.OPEN);
          toggleBtn.setAttribute('aria-expanded', String(isOpen));
        });
        navLinks.querySelectorAll('a').forEach(function (link) {
          link.addEventListener('click', function () {
            navLinks.classList.remove(config.UI_CLASSES.OPEN);
            toggleBtn.setAttribute('aria-expanded', 'false');
          });
        });
      }

      const backBtn = document.getElementById('backToTop');
      if (backBtn) {
        window.addEventListener('scroll', function () {
          backBtn.classList.toggle(config.UI_CLASSES.VISIBLE, window.scrollY > config.UI_THRESHOLDS.SCROLL_TOP_VISIBLE_PX);
        });
        backBtn.addEventListener('click', function () {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
    }

    /**
     * @description Initializes the interactive Before/After perspective comparison slider.
     * @returns {void}
     */
    function initBeforeAfterSlider() {
      const baRange = /** @type {HTMLInputElement | null} */ (document.getElementById('baRange'));
      const baBefore = document.getElementById('baBefore');
      const baDivider = document.getElementById('baDivider');
      if (!baRange || !baBefore || !baDivider) {
        return;
      }

      /**
       * @description Synchronizes slider percentage clipPath and divider line position.
       * @returns {void}
       */
      function syncSlider() {
        if (!baRange || !baBefore || !baDivider) return;
        const pct = Number(baRange.value);
        baBefore.style.clipPath = 'inset(0 ' + (100 - pct) + '% 0 0)';
        baDivider.style.left = pct + '%';
      }

      baRange.addEventListener('input', syncSlider);
      syncSlider();
    }

    /**
     * @description Initializes accessible FAQ accordion expand/collapse items.
     * @returns {void}
     */
    function initAccordionGroup() {
      document.querySelectorAll('.faq-question').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const item = btn.closest('.faq-item');
          if (!item) return;
          const wasActive = item.classList.contains(config.UI_CLASSES.ACTIVE);
          document.querySelectorAll('.faq-item').forEach(function (node) {
            node.classList.remove(config.UI_CLASSES.ACTIVE);
          });
          if (!wasActive) {
            item.classList.add(config.UI_CLASSES.ACTIVE);
          }
        });
      });
    }

    /**
     * @description Initializes category filter pills on changelog lists.
     * @returns {void}
     */
    function initFilterBar() {
      const filterPills = document.querySelectorAll('[data-filter-cat]');
      if (filterPills.length === 0) {
        return;
      }

      filterPills.forEach(function (pill) {
        pill.addEventListener('click', function () {
          const cat = pill.getAttribute('data-filter-cat') || 'all';
          filterPills.forEach(function (node) {
            node.classList.toggle(config.UI_CLASSES.ACTIVE, node === pill);
          });
          document.querySelectorAll('[data-entry-cat]').forEach(function (entry) {
            const cats = (entry.getAttribute('data-entry-cat') || '').split(' ');
            entry.classList.toggle(config.UI_CLASSES.HIDDEN, cat !== 'all' && !cats.includes(cat));
          });
          document.querySelectorAll('.release-card').forEach(function (card) {
            const entries = card.querySelectorAll('[data-entry-cat]');
            if (entries.length === 0) return;
            const visibleCount = Array.prototype.filter.call(entries, function (el) {
              return !el.classList.contains(config.UI_CLASSES.HIDDEN);
            }).length;
            card.classList.toggle(config.UI_CLASSES.HIDDEN, visibleCount === 0);
          });
        });
      });
    }

    /**
     * @description Initializes SHA-256 copy buttons with localized confirmation toast text.
     * @returns {void}
     */
    function initCopyButtons() {
      document.querySelectorAll('[data-copy-text]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const txt = btn.getAttribute('data-copy-text');
          if (!txt || !navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
            return;
          }
          try {
            navigator.clipboard.writeText(txt).then(function () {
              const labelKey = btn.getAttribute('data-i18n');
              const fallbackPrev = btn.textContent || '';
              btn.textContent = i18n.getText('common.copyDone', 'Copied ✓');
              setTimeout(function () {
                btn.textContent = labelKey ? i18n.getText(labelKey, fallbackPrev) : fallbackPrev;
              }, config.UI_DELAYS_MS.COPY_FEEDBACK_RESET);
            }).catch(function () {});
          } catch (_) {}
        });
      });
    }

    /**
     * @description Mounts all shared interactive widget controllers safely.
     * @returns {void}
     */
    function init() {
      if (typeof document === 'undefined') {
        return;
      }
      initNavigationAndScroll();
      initBeforeAfterSlider();
      initAccordionGroup();
      initFilterBar();
      initCopyButtons();
    }

    return Object.freeze({
      init,
      initNavigationAndScroll,
      initBeforeAfterSlider,
      initAccordionGroup,
      initFilterBar,
      initCopyButtons,
    });
  }
);
