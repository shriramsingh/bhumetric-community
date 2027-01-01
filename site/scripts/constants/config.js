// @ts-check

(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    const ns = /** @type {Record<string, any>} */ (root);
    ns.BhuMetricWeb = ns.BhuMetricWeb || {};
    ns.BhuMetricWeb.config = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  /**
   * @description Builds the frozen website configuration constants matching core regional unit math.
   * @returns {Readonly<{
   *   STORE_URLS: Readonly<{
   *     INDUS_APPSTORE: string;
   *     YOUTUBE_CHANNEL: string;
   *     GITHUB_ISSUES: string;
   *     GITHUB_DISCUSSIONS: string;
   *     TOUCHPROOF_SITE: string;
   *     AUTHOR_PORTFOLIO: string;
   *   }>;
   *   YOUTUBE_VIDEOS: Readonly<{
   *     NAKSHA_DEMO_EN: string;
   *     NAKSHA_DEMO_HI: string;
   *     NAKSHA_SHORT_EN: string;
   *     NAKSHA_SHORT_HI: string;
   *   }>;
   *   STORAGE_KEYS: Readonly<{ SITE_LANG: string }>;
   *   LANGUAGE_CODES: Readonly<{ EN: 'en'; HI: 'hi' }>;
   *   LAGGA_LIMITS: Readonly<{
   *     DEFAULT_HAATH: number;
   *     MIN_HAATH: number;
   *     MAX_HAATH: number;
   *     DHUR_PER_KATHA: number;
   *     DHURKI_PER_DHUR: number;
   *     KATHA_PER_BIGHA: number;
   *     DHUR_PER_BIGHA: number;
   *   }>;
   *   CONVERSION_FACTORS: Readonly<{
   *     FEET_PER_HAATH: number;
   *     SQ_FEET_PER_SQ_METER: number;
   *     SQ_FEET_PER_DECIMAL: number;
   *     SQ_METERS_PER_ACRE: number;
   *     SQ_METERS_PER_HECTARE: number;
   *   }>;
   *   UI_DELAYS_MS: Readonly<{ COPY_FEEDBACK_RESET: number }>;
   *   UI_THRESHOLDS: Readonly<{ SCROLL_TOP_VISIBLE_PX: number }>;
   *   UI_CLASSES: Readonly<{ HIDDEN: string; ACTIVE: string; OPEN: string; VISIBLE: string; ZOOMED: string }>;
   *   ASSET_VERSION: string;
   * }>} Frozen application constants object.
   */
  function createConfig() {
    return Object.freeze({
      STORE_URLS: Object.freeze({
        INDUS_APPSTORE: 'https://www.phonepeappstore.com/apps/tools/bhumetric/com.bhumetric.app/?page=details&id=com.bhumetric.app',
        YOUTUBE_CHANNEL: 'https://www.youtube.com/@BhuMetric',
        GITHUB_ISSUES: 'https://github.com/shriramsingh/bhumetric-community/issues/new/choose',
        GITHUB_DISCUSSIONS: 'https://github.com/shriramsingh/bhumetric-community/discussions',
        TOUCHPROOF_SITE: 'https://shriramsingh.github.io/touchproof-community/',
        AUTHOR_PORTFOLIO: 'https://shriramsingh-devvercel.vercel.app/projects/bhumetric',
      }),
      YOUTUBE_VIDEOS: Object.freeze({
        NAKSHA_DEMO_EN: 'https://www.youtube.com/watch?v=pUseTAbxJGg',
        NAKSHA_DEMO_HI: 'https://www.youtube.com/watch?v=hDUW1EfVShE',
        NAKSHA_SHORT_EN: 'https://youtube.com/shorts/rThwcMHxhVU',
        NAKSHA_SHORT_HI: 'https://youtube.com/shorts/KMt_58j2cfc',
      }),
      STORAGE_KEYS: Object.freeze({
        SITE_LANG: 'bhumetric_site_lang',
      }),
      LANGUAGE_CODES: Object.freeze({
        EN: 'en',
        HI: 'hi',
      }),
      LAGGA_LIMITS: Object.freeze({
        DEFAULT_HAATH: 5.5,
        MIN_HAATH: 4.0,
        MAX_HAATH: 9.0,
        DHUR_PER_KATHA: 20,
        DHURKI_PER_DHUR: 20,
        KATHA_PER_BIGHA: 20,
        DHUR_PER_BIGHA: 400,
      }),
      CONVERSION_FACTORS: Object.freeze({
        FEET_PER_HAATH: 1.5,
        SQ_FEET_PER_SQ_METER: 10.763910416709722,
        SQ_FEET_PER_DECIMAL: 435.6,
        SQ_METERS_PER_ACRE: 4046.8564224,
        SQ_METERS_PER_HECTARE: 10000,
      }),
      UI_DELAYS_MS: Object.freeze({
        COPY_FEEDBACK_RESET: 1800,
      }),
      UI_THRESHOLDS: Object.freeze({
        SCROLL_TOP_VISIBLE_PX: 360,
      }),
      UI_CLASSES: Object.freeze({
        HIDDEN: 'hidden',
        ACTIVE: 'active',
        OPEN: 'open',
        VISIBLE: 'visible',
        ZOOMED: 'zoomed',
      }),
      ASSET_VERSION: '3.2',
    });
  }

  return createConfig();
});
