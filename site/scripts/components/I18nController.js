// @ts-check

(function (root, factory) {
  const ns = /** @type {Record<string, any>} */ (root).BhuMetricWeb || {};
  const api = factory(ns.config, ns.domUtils, ns.locales);
  if (typeof module === 'object' && module && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    /** @type {Record<string, any>} */ (root).BhuMetricWeb = ns;
    ns.i18n = api;
  }
})(
  typeof globalThis !== 'undefined' ? globalThis : this,
  /**
   * @param {typeof import('../constants/config.js')} config
   * @param {typeof import('./domUtils.js')} domUtils
   * @param {{ en: import('../locales/en.js'); hi: import('../locales/hi.js') }} locales
   */
  function (config, domUtils, locales) {
    /** @type {'en' | 'hi'} */
    let activeLang = 'en';
    /** @type {Array<(lang: 'en' | 'hi') => void>} */
    const listeners = [];

    /**
     * @description Normalizes any raw language input into supported website language codes ("en" | "hi").
     * @param {string | null | undefined} rawLang Candidate language code.
     * @returns {'en' | 'hi'} Valid language code defaulting to "en".
     */
    function normalizeLang(rawLang) {
      return rawLang === config.LANGUAGE_CODES.HI ? config.LANGUAGE_CODES.HI : config.LANGUAGE_CODES.EN;
    }

    /**
     * @description Returns the currently active site language ("en" | "hi").
     * @returns {'en' | 'hi'} Active language code.
     */
    function getLanguage() {
      return activeLang;
    }

    /**
     * @description Looks up a translated string for the active language (falling back cleanly to English).
     * @param {string} dottedKey Dotted translation path inside locales.
     * @param {string} [fallbackText] Fallback string if key is absent in both locales.
     * @returns {string} Resolved translation string.
     */
    function getText(dottedKey, fallbackText) {
      if (!locales) {
        return fallbackText || '';
      }
      const primary = domUtils.resolveLocaleValue(locales[activeLang], dottedKey);
      if (primary !== null) {
        return primary;
      }
      const backup = domUtils.resolveLocaleValue(locales[config.LANGUAGE_CODES.EN], dottedKey);
      return backup !== null ? backup : fallbackText || '';
    }

    /**
     * @description Registers a callback triggered whenever the active website language updates.
     * @param {(lang: 'en' | 'hi') => void} handler Subscriber callback.
     * @returns {void}
     */
    function subscribe(handler) {
      if (typeof handler === 'function') {
        listeners.push(handler);
      }
    }

    /**
     * @description Applies data-i18n-attr attribute mappings (syntax: "attr:dotted.key;attr2:dotted.key2").
     * @param {Element} el DOM element carrying data-i18n-attr.
     * @param {Record<string, any>} dict Active locale dictionary.
     * @returns {void}
     */
    function applyTranslatedAttributes(el, dict) {
      const spec = el.getAttribute('data-i18n-attr');
      if (!spec) {
        return;
      }
      const pairs = spec.split(';');
      for (let i = 0; i < pairs.length; i += 1) {
        const pair = pairs[i].trim();
        if (!pair) continue;
        const colonIdx = pair.indexOf(':');
        if (colonIdx <= 0) continue;
        const attrName = pair.slice(0, colonIdx).trim();
        const key = pair.slice(colonIdx + 1).trim();
        const value = domUtils.resolveLocaleValue(dict, key);
        if (value !== null) {
          el.setAttribute(attrName, value);
        }
      }
    }

    /**
     * @description Applies language state across buttons, data-lang-block regions, data-i18n nodes, and attributes.
     * @param {string} targetLang Desired language ("en" or "hi").
     * @param {boolean} [persist] Whether to write choice to localStorage (default true).
     * @returns {void}
     */
    function applyLanguage(targetLang, persist) {
      const nextLang = normalizeLang(targetLang);
      activeLang = nextLang;

      if (typeof document !== 'undefined') {
        document.documentElement.lang = nextLang;
        const buttons = document.querySelectorAll('[data-lang-btn]');
        buttons.forEach(function (btn) {
          const isMatch = btn.getAttribute('data-lang-btn') === nextLang;
          btn.classList.toggle(config.UI_CLASSES.ACTIVE, isMatch);
          btn.setAttribute('aria-pressed', String(isMatch));
        });

        const blocks = document.querySelectorAll('[data-lang-block]');
        blocks.forEach(function (block) {
          const isMatch = block.getAttribute('data-lang-block') === nextLang;
          block.classList.toggle(config.UI_CLASSES.HIDDEN, !isMatch);
        });

        const dict = locales && locales[nextLang];
        if (dict) {
          document.querySelectorAll('[data-i18n]').forEach(function (el) {
            const key = el.getAttribute('data-i18n');
            if (!key) return;
            const value = domUtils.resolveLocaleValue(dict, key);
            if (value !== null) {
              el.innerHTML = value;
            }
          });
          document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
            applyTranslatedAttributes(el, dict);
          });
        }
      }

      if (persist !== false) {
        domUtils.safeWriteStorage(config.STORAGE_KEYS.SITE_LANG, nextLang);
      }

      for (let i = 0; i < listeners.length; i += 1) {
        try {
          listeners[i](nextLang);
        } catch (_) {}
      }
    }

    /**
     * @description Binds click handlers on language switchers and restores saved language from localStorage.
     * @returns {void}
     */
    function init() {
      if (typeof document === 'undefined') {
        return;
      }
      const langButtons = document.querySelectorAll('[data-lang-btn]');
      langButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          applyLanguage(btn.getAttribute('data-lang-btn') || config.LANGUAGE_CODES.EN, true);
        });
      });

      const saved = domUtils.safeReadStorage(config.STORAGE_KEYS.SITE_LANG);
      if (saved === config.LANGUAGE_CODES.HI) {
        applyLanguage(config.LANGUAGE_CODES.HI, false);
      } else {
        applyLanguage(config.LANGUAGE_CODES.EN, false);
      }
    }

    return Object.freeze({
      getLanguage,
      getText,
      subscribe,
      applyLanguage,
      init,
    });
  }
);
