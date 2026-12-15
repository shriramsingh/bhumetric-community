// @ts-check

const config = require('../../site/scripts/constants/config.js');
const enLocale = require('../../site/scripts/locales/en.js');
const domUtils = require('../../site/scripts/components/domUtils.js');

/**
 * @description Renders a reusable Store-First call-to-action strip parameterized by locale keys and optional secondary link.
 * @param {{
 *   promptKey: string;
 *   mode?: 'store-and-releases' | 'store-only' | 'support';
 *   marginTop?: string;
 * }} props Component configuration props.
 * @returns {string} Formatted .cta-strip HTML block.
 */
function renderCtaStrip(props) {
  const promptText = domUtils.resolveLocaleValue(enLocale, props.promptKey) || '';
  const mode = props.mode || 'store-and-releases';
  const storeHref = config.STORE_URLS.INDUS_APPSTORE.replace(/&/g, '&amp;');
  const styleAttr = props.marginTop ? ` style="margin-top: ${props.marginTop};"` : '';

  if (mode === 'support') {
    return [
      `      <div class="cta-strip"${styleAttr}>`,
      `        <p data-i18n="${props.promptKey}">${promptText}</p>`,
      `        <a class="btn btn-primary btn-sm" href="contact.html" data-i18n="ctaStrips.faqSupportBtn">${enLocale.ctaStrips.faqSupportBtn}</a>`,
      '      </div>',
    ].join('\n');
  }

  if (mode === 'store-only') {
    return [
      `        <div class="cta-strip"${styleAttr}>`,
      `          <p data-i18n="${props.promptKey}">${promptText}</p>`,
      `          <a class="btn btn-indus btn-sm" href="${storeHref}" target="_blank" rel="noopener" data-i18n="common.installIndusHero">${enLocale.common.installIndusHero}</a>`,
      '        </div>',
    ].join('\n');
  }

  return [
    `      <div class="cta-strip"${styleAttr}>`,
    `        <p data-i18n="${props.promptKey}">${promptText}</p>`,
    '        <div style="display: flex; gap: 10px; flex-wrap: wrap;">',
    `          <a class="btn btn-indus btn-sm" href="${storeHref}" target="_blank" rel="noopener" data-i18n="common.installIndusBtn">${enLocale.common.installIndusBtn}</a>`,
    `          <a class="btn btn-secondary btn-sm" href="releases.html" data-i18n="common.releaseHistoryLink">${enLocale.common.releaseHistoryLink}</a>`,
    '        </div>',
    '      </div>',
  ].join('\n');
}

module.exports = { renderCtaStrip };
