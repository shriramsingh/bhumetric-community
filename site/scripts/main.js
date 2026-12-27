// @ts-check

(function (root) {
  /**
   * @description Bootstraps all modular BhuMetric website controllers cleanly inside guarded error boundaries.
   * @returns {void}
   */
  function bootstrapBhuMetricSite() {
    const ns = /** @type {Record<string, any>} */ (root).BhuMetricWeb;
    if (!ns) {
      return;
    }
    const orderedInitializers = [
      ns.i18n,
      ns.mediaPreview,
      ns.laggaCalculator,
      ns.workflowTour,
      ns.controls,
    ];
    for (let i = 0; i < orderedInitializers.length; i += 1) {
      const mod = orderedInitializers[i];
      if (mod && typeof mod.init === 'function') {
        try {
          mod.init();
        } catch (_) {}
      }
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bootstrapBhuMetricSite);
    } else {
      bootstrapBhuMetricSite();
    }
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
