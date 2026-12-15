// @ts-check

/**
 * @typedef {'sqM' | 'sqFt' | 'decimal' | 'acre' | 'hectare' | 'bigha' | 'katha' | 'dhur' | 'dhurki'} AreaUnitId
 */

(function (root, factory) {
  const deps =
    typeof module === 'object' && module && module.exports
      ? {
          config: require('../constants/config.js'),
          digitUtils: require('./digitUtils.js'),
        }
      : {
          config: /** @type {Record<string, any>} */ (root).BhuMetricWeb.config,
          digitUtils: /** @type {Record<string, any>} */ (root).BhuMetricWeb.digitUtils,
        };
  const api = factory(deps.config, deps.digitUtils);
  if (typeof module === 'object' && module && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    const ns = /** @type {Record<string, any>} */ (root);
    ns.BhuMetricWeb = ns.BhuMetricWeb || {};
    ns.BhuMetricWeb.laggaMath = api;
  }
})(
  typeof globalThis !== 'undefined' ? globalThis : this,
  /**
   * @param {typeof import('../constants/config.js')} config
   * @param {typeof import('./digitUtils.js')} digitUtils
   */
  function (config, digitUtils) {
    /**
     * @typedef {Object} LaggaMetrics
   * @property {number} haath
   * @property {number} laggaFeet
   * @property {number} dhurSqFt
   * @property {number} dhurSqM
   * @property {number} kathaSqFt
   * @property {number} bighaSqFt
   */

  /**
   * @typedef {Object} LaggaAreaBreakdown
   * @property {number} haath
   * @property {number} laggaFeet
   * @property {number} dhurSqFt
   * @property {number} kathaSqFt
   * @property {number} sqMeters
   * @property {number} sqFeet
   * @property {number} decimals
   * @property {number} acres
   * @property {number} hectares
   * @property {number} totalDhur
   * @property {number} bigha
   * @property {number} katha
   * @property {number} dhur
   * @property {number} dhurki
   */

  /**
   * @description Resolves base Lagga linear and square-unit geometry metrics for a given Lagga length in Haath.
   * @param {string | number} rawHaath Lagga value in Haath (supported range 4.0 to 9.0, Devanagari digits allowed).
   * @returns {LaggaMetrics} Exact 64-bit base area metrics for 1 Dhur, 1 Katha, and 1 Bigha.
   */
  function getLaggaMetrics(rawHaath) {
    const { MIN_HAATH, MAX_HAATH, DEFAULT_HAATH, DHUR_PER_KATHA, KATHA_PER_BIGHA } = config.LAGGA_LIMITS;
    const { FEET_PER_HAATH, SQ_FEET_PER_SQ_METER } = config.CONVERSION_FACTORS;

    const parsed = digitUtils.parseLocalizedFloat(rawHaath, DEFAULT_HAATH);
    const haath = digitUtils.clampNumber(parsed, MIN_HAATH, MAX_HAATH);
    const laggaFeet = haath * FEET_PER_HAATH;
    const dhurSqFt = laggaFeet * laggaFeet;
    const dhurSqM = dhurSqFt / SQ_FEET_PER_SQ_METER;
    const kathaSqFt = dhurSqFt * DHUR_PER_KATHA;
    const bighaSqFt = kathaSqFt * KATHA_PER_BIGHA;

    return {
      haath,
      laggaFeet,
      dhurSqFt,
      dhurSqM,
      kathaSqFt,
      bighaSqFt,
    };
  }

  /**
   * @description Converts an area quantity from any supported regional or standard unit into square meters.
   * @param {number} value Non-negative numeric quantity in the source unit.
   * @param {AreaUnitId} unit Source area unit identifier.
   * @param {number} dhurSqM Size of 1 Dhur in square meters for the active Lagga.
   * @returns {number} Equivalent 64-bit floating-point area in square meters.
   */
  function convertAreaToSqMeters(value, unit, dhurSqM) {
    const { SQ_FEET_PER_SQ_METER, SQ_FEET_PER_DECIMAL, SQ_METERS_PER_ACRE, SQ_METERS_PER_HECTARE } =
      config.CONVERSION_FACTORS;
    const { DHUR_PER_KATHA, DHURKI_PER_DHUR, DHUR_PER_BIGHA } = config.LAGGA_LIMITS;

    /** @type {Record<AreaUnitId, number>} */
    const sqMPerUnit = {
      sqM: 1,
      sqFt: 1 / SQ_FEET_PER_SQ_METER,
      decimal: SQ_FEET_PER_DECIMAL / SQ_FEET_PER_SQ_METER,
      acre: SQ_METERS_PER_ACRE,
      hectare: SQ_METERS_PER_HECTARE,
      bigha: dhurSqM * DHUR_PER_BIGHA,
      katha: dhurSqM * DHUR_PER_KATHA,
      dhur: dhurSqM,
      dhurki: dhurSqM / DHURKI_PER_DHUR,
    };

    const multiplier = sqMPerUnit[unit];
    if (typeof multiplier !== 'number' || !Number.isFinite(value) || value < 0) {
      return 0;
    }
    return value * multiplier;
  }

  /**
   * @description Computes the complete 64-bit regional and standard area breakdown for an input value and Lagga.
   * @param {string | number} rawHaath Lagga in Haath (ASCII or Devanagari digits).
   * @param {string | number} rawValue Area input quantity (ASCII or Devanagari digits).
   * @param {AreaUnitId} unit Input unit identifier.
   * @returns {LaggaAreaBreakdown} Full unrounded 64-bit area breakdown.
   */
  function computeLaggaAreaBreakdown(rawHaath, rawValue, unit) {
    const { SQ_FEET_PER_SQ_METER, SQ_FEET_PER_DECIMAL, SQ_METERS_PER_ACRE, SQ_METERS_PER_HECTARE } =
      config.CONVERSION_FACTORS;
    const { DHUR_PER_BIGHA, DHUR_PER_KATHA, DHURKI_PER_DHUR } = config.LAGGA_LIMITS;

    const metrics = getLaggaMetrics(rawHaath);
    const val = digitUtils.parseLocalizedFloat(rawValue, 0, 0);
    const sqMeters = convertAreaToSqMeters(val, unit, metrics.dhurSqM);
    const sqFeet = sqMeters * SQ_FEET_PER_SQ_METER;
    const decimals = sqFeet / SQ_FEET_PER_DECIMAL;
    const acres = sqMeters / SQ_METERS_PER_ACRE;
    const hectares = sqMeters / SQ_METERS_PER_HECTARE;

    const totalDhur = sqMeters / metrics.dhurSqM;
    const bigha = Math.floor(totalDhur / DHUR_PER_BIGHA);
    const remAfterBigha = totalDhur % DHUR_PER_BIGHA;
    const katha = Math.floor(remAfterBigha / DHUR_PER_KATHA);
    const remAfterKatha = remAfterBigha % DHUR_PER_KATHA;
    const dhur = Math.floor(remAfterKatha);
    const dhurki = (remAfterKatha - dhur) * DHURKI_PER_DHUR;

    return {
      haath: metrics.haath,
      laggaFeet: metrics.laggaFeet,
      dhurSqFt: metrics.dhurSqFt,
      kathaSqFt: metrics.kathaSqFt,
      sqMeters,
      sqFeet,
      decimals,
      acres,
      hectares,
      totalDhur,
      bigha,
      katha,
      dhur,
      dhurki,
    };
  }

  return Object.freeze({
    getLaggaMetrics,
    convertAreaToSqMeters,
    computeLaggaAreaBreakdown,
  });
});
