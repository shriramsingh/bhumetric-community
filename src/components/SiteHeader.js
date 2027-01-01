// @ts-check

const config = require('../../site/scripts/constants/config.js');
const enLocale = require('../../site/scripts/locales/en.js');

/**
 * @description Renders the shared sticky mobile header navigation with active tab highlight and EN/HI switcher.
 * @param {{ isHome?: boolean; activeNav?: 'home' | 'guides' | 'releases' | 'changelog' | 'faq' | '' }} [props] Header rendering parameters.
 * @returns {string} Canonical semantic <header> markup.
 */
function renderSiteHeader(props) {
  const opts = props || {};
  const isHome = Boolean(opts.isHome);
  const activeNav = opts.activeNav || '';

  /**
   * @param {string} navId
   * @returns {string}
   */
  function activeAttr(navId) {
    return activeNav === navId ? ' class="active"' : '';
  }

  const navItems = isHome
    ? [
        `<a href="#workflow-tour" data-i18n="nav.workflowTour">${enLocale.nav.workflowTour}</a>`,
        `<a href="#video-hub" data-i18n="nav.videos">${enLocale.nav.videos}</a>`,
        `<a href="#capabilities" data-i18n="nav.capabilities">${enLocale.nav.capabilities}</a>`,
        `<a href="#calculator" data-i18n="nav.calculator">${enLocale.nav.calculator}</a>`,
        `<a href="guide.html"${activeAttr('guides')} data-i18n="nav.guides">${enLocale.nav.guides}</a>`,
        `<a href="releases.html"${activeAttr('releases')} data-i18n="nav.releases">${enLocale.nav.releases}</a>`,
        `<a href="changelog.html"${activeAttr('changelog')} data-i18n="nav.changelog">${enLocale.nav.changelog}</a>`,
        `<a href="#faq"${activeAttr('faq')} data-i18n="nav.faq">${enLocale.nav.faq}</a>`,
      ]
    : [
        `<a href="index.html"${activeAttr('home')} data-i18n="nav.home">${enLocale.nav.home}</a>`,
        `<a href="index.html#video-hub" data-i18n="nav.videos">${enLocale.nav.videos}</a>`,
        `<a href="index.html#calculator" data-i18n="nav.calculator">${enLocale.nav.calculator}</a>`,
        `<a href="guide.html"${activeAttr('guides')} data-i18n="nav.guides">${enLocale.nav.guides}</a>`,
        `<a href="releases.html"${activeAttr('releases')} data-i18n="nav.releases">${enLocale.nav.releases}</a>`,
        `<a href="changelog.html"${activeAttr('changelog')} data-i18n="nav.changelog">${enLocale.nav.changelog}</a>`,
        `<a href="faq.html"${activeAttr('faq')} data-i18n="nav.faq">${enLocale.nav.faq}</a>`,
      ];

  const storeHref = config.STORE_URLS.INDUS_APPSTORE.replace(/&/g, '&amp;');

  return [
    '  <header class="site-header">',
    '    <div class="shell nav-bar">',
    '      <a class="brand" href="index.html">',
    '        <img src="assets/favicon.png" alt="BhuMetric App Icon" width="36" height="36" />',
    '        <span>',
    `          <span data-i18n="brand.name">${enLocale.brand.name}</span>`,
    `          <span class="brand-sub" data-i18n="brand.subtitle">${enLocale.brand.subtitle}</span>`,
    '        </span>',
    '      </a>',
    '      <nav class="nav-links" aria-label="Main navigation">',
    ...navItems.map((line) => `        ${line}`),
    '      </nav>',
    '      <div class="nav-cta">',
    '        <div class="lang-switch" role="group" aria-label="Language switch">',
    '          <button type="button" class="lang-btn active" data-lang-btn="en" aria-pressed="true">EN</button>',
    '          <button type="button" class="lang-btn" data-lang-btn="hi" aria-pressed="false">&#x0939;&#x093f;</button>',
    '        </div>',
    `        <a class="btn btn-indus btn-sm" href="${storeHref}" target="_blank" rel="noopener" data-i18n="nav.getApp">${enLocale.nav.getApp}</a>`,
    `        <button class="nav-toggle" aria-label="${enLocale.nav.toggleMenuLabel}" aria-expanded="false" data-i18n-attr="aria-label:nav.toggleMenuLabel">&#9776;</button>`,
    '      </div>',
    '    </div>',
    '  </header>',
  ].join('\n');
}

module.exports = { renderSiteHeader };
