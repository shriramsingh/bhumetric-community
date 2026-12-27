// @ts-check

(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    const ns = /** @type {Record<string, any>} */ (root);
    ns.BhuMetricWeb = ns.BhuMetricWeb || {};
    ns.BhuMetricWeb.digitUtils = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const DEVANAGARI_ZERO_CODE = 0x0966;
  const DEVANAGARI_NINE_CODE = 0x096f;

  /**
   * @description Normalizes Devanagari digits (०–९) and whitespace into ASCII digits (0–9) before numeric parsing.
   * @param {string | number | null | undefined} rawValue User-entered numeric text or number.
   * @returns {string} ASCII-normalized string trimmed of surrounding whitespace and grouping commas.
   */
  function normalizeDigits(rawValue) {
    if (rawValue === null || rawValue === undefined) {
      return '';
    }
    const text = String(rawValue).trim().replace(/,/g, '');
    let out = '';
    for (let i = 0; i < text.length; i += 1) {
      const code = text.charCodeAt(i);
      if (code >= DEVANAGARI_ZERO_CODE && code <= DEVANAGARI_NINE_CODE) {
        out += String(code - DEVANAGARI_ZERO_CODE);
      } else {
        out += text[i];
      }
    }
    return out;
  }

  /**
   * @description Parses a localized numeric input string safely using normalizeDigits, returning a fallback if invalid.
   * @param {string | number | null | undefined} rawValue Input value supporting Devanagari or ASCII numerals.
   * @param {number} fallbackValue Fallback value used when parsing yields non-finite or NaN.
   * @param {number} [minAllowed] Optional inclusive lower bound; non-compliant inputs return fallback or clamp.
   * @returns {number} Parsed finite floating-point number.
   */
  function parseLocalizedFloat(rawValue, fallbackValue, minAllowed) {
    const normalized = normalizeDigits(rawValue);
    if (!normalized) {
      return fallbackValue;
    }
    const parsed = Number.parseFloat(normalized);
    if (!Number.isFinite(parsed)) {
      return fallbackValue;
    }
    if (typeof minAllowed === 'number' && parsed < minAllowed) {
      return minAllowed;
    }
    return parsed;
  }

  /**
   * @description Clamps a finite numeric value between inclusive minimum and maximum bounds.
   * @param {number} value Number to clamp.
   * @param {number} min Minimum inclusive bound.
   * @param {number} max Maximum inclusive bound.
   * @returns {number} Clamped value within [min, max].
   */
  function clampNumber(value, min, max) {
    if (!Number.isFinite(value)) {
      return min;
    }
    return Math.min(max, Math.max(min, value));
  }

  return Object.freeze({
    normalizeDigits,
    parseLocalizedFloat,
    clampNumber,
  });
});
