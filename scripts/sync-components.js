// @ts-check

const fs = require('node:fs');
const path = require('node:path');
const { renderSiteHeader } = require('../src/components/SiteHeader.js');
const { renderSiteFooter } = require('../src/components/SiteFooter.js');
const { renderCtaStrip } = require('../src/components/CtaStrip.js');
const { renderMobileStickyBar, renderSiteScripts } = require('../src/components/SiteScriptsAndBar.js');

const SITE_DIR = path.resolve(__dirname, '../site');
const COMPONENT_REGEX = /<!-- @component:([a-z-]+)(?:\s+(\{[^\n]*\}))? -->[\s\S]*?<!-- @\/component:\1 -->/g;

/**
 * @description Renders a registered layout component by name and JSON props.
 * @param {string} name Component identifier ("header", "footer", "cta-strip", "mobile-sticky-bar", "scripts").
 * @param {Record<string, any>} props Parsed JSON properties passed in the HTML comment marker.
 * @returns {string} Rendered HTML fragment.
 */
function renderComponentByName(name, props) {
  switch (name) {
    case 'header':
      return renderSiteHeader(props);
    case 'footer':
      return renderSiteFooter(props);
    case 'cta-strip':
      return renderCtaStrip(/** @type {any} */ (props));
    case 'mobile-sticky-bar':
      return renderMobileStickyBar();
    case 'scripts':
      return renderSiteScripts(props);
    default:
      throw new Error(`Unknown HTML component marker: "${name}"`);
  }
}

/**
 * @description Processes a single HTML file, regenerating all embedded component markers cleanly.
 * @param {string} content Raw HTML file content.
 * @returns {{ updated: string; matchCount: number }} Transformed HTML and marker count.
 */
function transformHtmlWithComponents(content) {
  let matchCount = 0;
  const updated = content.replace(COMPONENT_REGEX, (_fullMatch, name, rawJson) => {
    matchCount += 1;
    /** @type {Record<string, any>} */
    let props = {};
    if (rawJson) {
      props = JSON.parse(rawJson);
    }
    const headerComment = `<!-- @component:${name}${rawJson ? ` ${rawJson}` : ''} -->`;
    const footerComment = `<!-- @/component:${name} -->`;
    const body = renderComponentByName(name, props);
    return `${headerComment}\n${body}\n${footerComment}`;
  });
  return { updated, matchCount };
}

/**
 * @description Scans site/*.html files and synchronizes or verifies all component markers.
 * @param {boolean} checkOnly When true, reports drift without modifying files.
 * @returns {{ filesScanned: number; filesUpdated: string[]; filesWithoutHeader: string[] }} Sync summary.
 */
function runSync(checkOnly) {
  const entries = fs.readdirSync(SITE_DIR).filter((name) => name.endsWith('.html') && !name.startsWith('google'));
  /** @type {string[]} */
  const filesUpdated = [];
  /** @type {string[]} */
  const filesWithoutHeader = [];

  for (const filename of entries) {
    const filePath = path.join(SITE_DIR, filename);
    const original = fs.readFileSync(filePath, 'utf8');
    if (!original.includes('<!-- @component:header')) {
      filesWithoutHeader.push(filename);
    }
    const normalizedOriginal = original.replace(/\r\n/g, '\n');
    const { updated } = transformHtmlWithComponents(normalizedOriginal);
    if (updated !== normalizedOriginal) {
      filesUpdated.push(filename);
      if (!checkOnly) {
        const eol = original.includes('\r\n') ? '\r\n' : '\n';
        const output = eol === '\r\n' ? updated.replace(/\n/g, '\r\n') : updated;
        fs.writeFileSync(filePath, output, 'utf8');
      }
    }
  }
  return { filesScanned: entries.length, filesUpdated, filesWithoutHeader };
}

if (require.main === module) {
  const checkOnly = process.argv.includes('--check');
  const summary = runSync(checkOnly);
  if (checkOnly && summary.filesUpdated.length > 0) {
    console.error(`Out-of-sync components in ${summary.filesUpdated.length} file(s): ${summary.filesUpdated.join(', ')}`);
    process.exit(1);
  }
  console.log(
    `${checkOnly ? 'Verified' : 'Synced'} components across ${summary.filesScanned} HTML pages (${summary.filesUpdated.length} ${checkOnly ? 'out of sync' : 'updated'}).`
  );
}

module.exports = {
  renderComponentByName,
  transformHtmlWithComponents,
  runSync,
};
