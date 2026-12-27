// @ts-check

const config = require('../../site/scripts/constants/config.js');
const enLocale = require('../../site/scripts/locales/en.js');

/**
 * @description Renders the reusable single-line sticky mobile Indus Appstore install bar.
 * @returns {string} HTML markup for .mobile-sticky-bar.
 */
function renderMobileStickyBar() {
  const storeHref = config.STORE_URLS.INDUS_APPSTORE.replace(/&/g, '&amp;');
  return [
    '  <div class="mobile-sticky-bar">',
    `    <span data-i18n="stickyBar.summary">${enLocale.stickyBar.summary}</span>`,
    `    <a class="btn btn-indus btn-sm" href="${storeHref}" target="_blank" rel="noopener" data-i18n="stickyBar.cta">${enLocale.stickyBar.cta}</a>`,
    '  </div>',
  ].join('\n');
}

/**
 * @description Renders optional back-to-top button plus deterministic modular JS script sequence.
 * @param {{ includeBackToTop?: boolean }} [props] Rendering options.
 * @returns {string} Bottom control and ordered <script defer> HTML tags.
 */
function renderSiteScripts(props) {
  const opts = props || {};
  const includeBackToTop = opts.includeBackToTop !== false;
  const v = config.ASSET_VERSION;
  const scriptPaths = [
    `scripts/constants/config.js?v=${v}`,
    `scripts/core/digitUtils.js?v=${v}`,
    `scripts/core/laggaMath.js?v=${v}`,
    `scripts/locales/en.js?v=${v}`,
    `scripts/locales/hi.js?v=${v}`,
    `scripts/components/domUtils.js?v=${v}`,
    `scripts/components/I18nController.js?v=${v}`,
    `scripts/components/LaggaCalculatorWidget.js?v=${v}`,
    `scripts/components/WorkflowTourPlayer.js?v=${v}`,
    `scripts/components/MediaPreviewModal.js?v=${v}`,
    `scripts/components/InteractiveControls.js?v=${v}`,
    `scripts/main.js?v=${v}`,
  ];

  const lines = [];
  if (includeBackToTop) {
    lines.push(
      `  <button type="button" class="back-to-top" id="backToTop" aria-label="${enLocale.common.backToTopLabel}" data-i18n-attr="aria-label:common.backToTopLabel">&uarr;</button>`
    );
  }
  for (const src of scriptPaths) {
    lines.push(`  <script defer src="${src}"></script>`);
  }
  return lines.join('\n');
}

module.exports = {
  renderMobileStickyBar,
  renderSiteScripts,
};
