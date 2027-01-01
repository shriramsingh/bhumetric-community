// @ts-check

const config = require('../../site/scripts/constants/config.js');
const enLocale = require('../../site/scripts/locales/en.js');

/**
 * @description Renders the shared 4-column production footer with bilingual i18n keys.
 * @param {{ isHome?: boolean; includeLlms?: boolean }} [props] Footer rendering options.
 * @returns {string} Canonical <footer> markup.
 */
function renderSiteFooter(props) {
  const opts = props || {};
  const calcHref = opts.isHome ? '#calculator' : 'index.html#calculator';
  const storeHref = config.STORE_URLS.INDUS_APPSTORE.replace(/&/g, '&amp;');
  const discussHref = config.STORE_URLS.GITHUB_DISCUSSIONS;
  const touchProofHref = config.STORE_URLS.TOUCHPROOF_SITE;
  const portfolioHref = config.STORE_URLS.AUTHOR_PORTFOLIO;
  const youtubeChannelHref = config.STORE_URLS.YOUTUBE_CHANNEL;
  const supportTail = opts.includeLlms
    ? `<span data-i18n="footer.supportLabel">${enLocale.footer.supportLabel}</span> <a href="mailto:dev.shriramsingh@gmail.com">dev.shriramsingh@gmail.com</a> &middot; <a href="${portfolioHref}" target="_blank" rel="noopener" data-i18n="footer.portfolioLink">${enLocale.footer.portfolioLink}</a> &middot; <a href="llms.txt">llms.txt</a>`
    : `<span data-i18n="footer.supportLabel">${enLocale.footer.supportLabel}</span> <a href="mailto:dev.shriramsingh@gmail.com">dev.shriramsingh@gmail.com</a> &middot; <a href="${portfolioHref}" target="_blank" rel="noopener" data-i18n="footer.portfolioLink">${enLocale.footer.portfolioLink}</a>`;

  return [
    '  <footer class="site-footer">',
    '    <div class="shell">',
    '      <div class="footer-cols">',
    '        <div>',
    '          <div class="footer-brand-title">',
    '            <img src="assets/favicon.png" alt="BhuMetric Icon" width="30" height="30" />',
    `            <span data-i18n="brand.name">${enLocale.brand.name}</span>`,
    '          </div>',
    `          <p class="footer-brand-desc" data-i18n="footer.description">${enLocale.footer.description}</p>`,
    '        </div>',
    '        <div class="footer-col">',
    `          <h4 data-i18n="footer.downloadsHeading">${enLocale.footer.downloadsHeading}</h4>`,
    '          <ul>',
    `            <li><a href="${storeHref}" target="_blank" rel="noopener" data-i18n="footer.indusStore">${enLocale.footer.indusStore}</a></li>`,
    `            <li><a href="release-v1.0.3.html" data-i18n="footer.releaseV103">${enLocale.footer.releaseV103}</a></li>`,
    `            <li><a href="releases.html" data-i18n="footer.releaseHistory">${enLocale.footer.releaseHistory}</a></li>`,
    `            <li><a href="changelog.html" data-i18n="footer.changelog">${enLocale.footer.changelog}</a></li>`,
    `            <li><a href="${calcHref}" data-i18n="footer.liveCalculator">${enLocale.footer.liveCalculator}</a></li>`,
    '          </ul>',
    '        </div>',
    '        <div class="footer-col">',
    `          <h4 data-i18n="footer.guidesHeading">${enLocale.footer.guidesHeading}</h4>`,
    '          <ul>',
    `            <li><a href="guide.html" data-i18n="footer.quickGuide">${enLocale.footer.quickGuide}</a></li>`,
    `            <li><a href="bihari-bigha-katha-lagga-calculator.html" data-i18n="footer.laggaGuide">${enLocale.footer.laggaGuide}</a></li>`,
    `            <li><a href="naksha-scale-16-inch-to-1-mile-guide.html" data-i18n="footer.scaleGuide">16&quot; = 1 Mile &amp; Paper Ruler</a></li>`,
    `            <li><a href="batwara-land-division-guide.html" data-i18n="footer.batwaraGuide">${enLocale.footer.batwaraGuide}</a></li>`,
    `            <li><a href="najari-naksha-pdf-report-guide.html" data-i18n="footer.najariGuide">${enLocale.footer.najariGuide}</a></li>
            <li><a href="${youtubeChannelHref}" target="_blank" rel="noopener" data-i18n="footer.youtubeVideos">${enLocale.footer.youtubeVideos}</a></li>`,
    '          </ul>',
    '        </div>',
    '        <div class="footer-col">',
    `          <h4 data-i18n="footer.trustHeading">${enLocale.footer.trustHeading}</h4>`,
    '          <ul>',
    `            <li><a href="privacy.html" data-i18n="footer.privacy">${enLocale.footer.privacy}</a></li>`,
    `            <li><a href="terms.html" data-i18n="footer.terms">${enLocale.footer.terms}</a></li>`,
    `            <li><a href="faq.html" data-i18n="footer.faq">${enLocale.footer.faq}</a></li>`,
    `            <li><a href="contact.html" data-i18n="footer.contact">${enLocale.footer.contact}</a></li>`,
    `            <li><a href="${discussHref}" target="_blank" rel="noopener" data-i18n="footer.discussions">${enLocale.footer.discussions}</a></li>`,
    `            <li><a href="${touchProofHref}" target="_blank" rel="noopener" data-i18n="footer.touchproofLink">${enLocale.footer.touchproofLink}</a></li>`,
    '          </ul>',
    '        </div>',
    '      </div>',
    '      <div class="footer-bottom">',
    `        <span data-i18n="footer.copyright">${enLocale.footer.copyright}</span>`,
    `        <span>${supportTail}</span>`,
    '      </div>',
    '    </div>',
    '  </footer>',
  ].join('\n');
}

module.exports = { renderSiteFooter };
