// @ts-check

(function (root, factory) {
  const ns = /** @type {Record<string, any>} */ (root).BhuMetricWeb || {};
  const api = factory(ns.laggaMath, ns.i18n);
  if (typeof module === 'object' && module && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    /** @type {Record<string, any>} */ (root).BhuMetricWeb = ns;
    ns.laggaCalculator = api;
  }
})(
  typeof globalThis !== 'undefined' ? globalThis : this,
  /**
   * @param {typeof import('../core/laggaMath.js')} laggaMath
   * @param {typeof import('./I18nController.js')} i18n
   */
  function (laggaMath, i18n) {
    /**
     * @description Sets textContent safely on a DOM element matching an ID.
     * @param {string} id Element id attribute.
     * @param {string} text Formatted display text.
     * @returns {void}
     */
    function setTextById(id, text) {
      const el = document.getElementById(id);
      if (el) {
        el.textContent = text;
      }
    }

    /**
     * @description Renders computed 64-bit area values cleanly into calculator DOM nodes using active language labels.
     * @returns {void}
     */
    function renderCalculator() {
      const laggaCustomEl = /** @type {HTMLInputElement | null} */ (document.getElementById('laggaCustom'));
      const areaInputEl = /** @type {HTMLInputElement | null} */ (document.getElementById('areaValueInput'));
      const areaUnitEl = /** @type {HTMLSelectElement | null} */ (document.getElementById('areaUnitInput'));
      if (!laggaCustomEl || !areaInputEl || !areaUnitEl) {
        return;
      }

      const unit = /** @type {import('../core/laggaMath.js').AreaUnitId} */ (areaUnitEl.value);
      const res = laggaMath.computeLaggaAreaBreakdown(laggaCustomEl.value, areaInputEl.value, unit);

      const uHaath = i18n.getText('calc.shortUnits.haath', 'Haath');
      const uFt = i18n.getText('calc.shortUnits.ft', 'ft');
      const uSqFt = i18n.getText('calc.shortUnits.sqFt', 'sq.ft');
      const uSqM = i18n.getText('calc.shortUnits.sqM', 'm²');
      const uBigha = i18n.getText('calc.shortUnits.bigha', 'Bigha');
      const uKatha = i18n.getText('calc.shortUnits.katha', 'Katha');
      const uDhur = i18n.getText('calc.shortUnits.dhur', 'Dhur');
      const uDhurki = i18n.getText('calc.shortUnits.dhurki', 'Dk');
      const uDecimal = i18n.getText('calc.shortUnits.decimal', 'Dec');
      const uAcre = i18n.getText('calc.shortUnits.acre', 'Ac');
      const uHectare = i18n.getText('calc.shortUnits.hectare', 'Ha');

      const ratioPrefix = i18n.getText('calc.ratioPrefix', 'Lagga:');
      const oneDhurEq = i18n.getText('calc.oneDhurEq', '1 Dhur =');
      const oneKathaEq = i18n.getText('calc.oneKathaEq', '1 Katha =');
      const haathFmt = res.haath.toFixed(2).replace(/\.00$/, '');
      const kathaSqFtFmt = res.kathaSqFt.toLocaleString(undefined, { maximumFractionDigits: 2 });

      setTextById(
        'laggaRatioLive',
        `${ratioPrefix} ${haathFmt} ${uHaath} (${res.laggaFeet.toFixed(2)} ${uFt}) · ${oneDhurEq} ${res.dhurSqFt.toFixed(2)} ${uSqFt} · ${oneKathaEq} ${kathaSqFtFmt} ${uSqFt}`
      );
      setTextById(
        'resComposite',
        `${res.bigha} ${uBigha} · ${res.katha} ${uKatha} · ${res.dhur} ${uDhur} · ${res.dhurki.toFixed(1)} ${uDhurki}`
      );
      setTextById('resDecimal', `${res.decimals.toFixed(3)} ${uDecimal}`);
      setTextById('resSqFt', `${Math.round(res.sqFeet).toLocaleString()} ${uSqFt}`);
      setTextById('resSqM', `${res.sqMeters.toFixed(2)} ${uSqM}`);
      setTextById('resKathaTotal', `${(res.totalDhur / 20).toFixed(3)} ${uKatha}`);
      setTextById('resDhurTotal', `${res.totalDhur.toFixed(2)} ${uDhur}`);
      setTextById('resAcre', `${res.acres.toFixed(4)} ${uAcre}`);
      setTextById('resHectare', `${res.hectares.toFixed(4)} ${uHectare}`);
    }

    /**
     * @description Initializes calculator event bindings and re-renders outputs on language switches.
     * @returns {void}
     */
    function init() {
      if (typeof document === 'undefined') {
        return;
      }
      const laggaPresetEl = /** @type {HTMLSelectElement | null} */ (document.getElementById('laggaPreset'));
      const laggaCustomEl = /** @type {HTMLInputElement | null} */ (document.getElementById('laggaCustom'));
      const areaInputEl = /** @type {HTMLInputElement | null} */ (document.getElementById('areaValueInput'));
      const areaUnitEl = /** @type {HTMLSelectElement | null} */ (document.getElementById('areaUnitInput'));

      if (laggaPresetEl && laggaCustomEl) {
        laggaPresetEl.addEventListener('change', function () {
          if (laggaPresetEl.value !== 'custom') {
            laggaCustomEl.value = laggaPresetEl.value;
          }
          renderCalculator();
        });
        laggaCustomEl.addEventListener('input', function () {
          laggaPresetEl.value = 'custom';
          renderCalculator();
        });
      }

      if (areaInputEl && areaUnitEl) {
        areaInputEl.addEventListener('input', renderCalculator);
        areaUnitEl.addEventListener('change', renderCalculator);
        renderCalculator();
      }

      i18n.subscribe(renderCalculator);
    }

    return Object.freeze({
      init,
      renderCalculator,
    });
  }
);
