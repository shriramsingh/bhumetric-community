// @ts-check

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

const require = createRequire(import.meta.url);
/** @type {typeof import('../site/scripts/constants/config.js')} */
const config = require('../site/scripts/constants/config.js');
/** @type {typeof import('../scripts/sync-components.js')} */
const { runSync } = require('../scripts/sync-components.js');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_DIR = path.resolve(__dirname, '../site');

/**
 * @description Lists all non-verification content HTML files inside site/.
 * @returns {string[]} HTML filenames.
 */
function listContentHtmlFiles() {
  return fs.readdirSync(SITE_DIR).filter((name) => name.endsWith('.html') && !name.startsWith('google'));
}

describe('Component synchronization, Store-First hygiene, and asset integrity', () => {
  it('ensures all HTML pages have synced header, footer, scripts, and zero drift', () => {
    const summary = runSync(true);
    expect(summary.filesWithoutHeader).toEqual([]);
    expect(summary.filesUpdated).toEqual([]);
  });

  it('includes EN/HI toggle, synced footer, and current CSS version across every content page', () => {
    const files = listContentHtmlFiles();
    for (const file of files) {
      const html = fs.readFileSync(path.join(SITE_DIR, file), 'utf8');
      expect(html, `${file} missing .lang-switch`).toContain('class="lang-switch"');
      expect(html, `${file} missing styles.css?v=${config.ASSET_VERSION}`).toContain(
        `styles/styles.css?v=${config.ASSET_VERSION}`
      );
      expect(html, `${file} missing main.js`).toContain(`scripts/main.js?v=${config.ASSET_VERSION}`);
    }
  });

  it('removes the superseded monolithic site.js script', () => {
    expect(fs.existsSync(path.join(SITE_DIR, 'scripts/site.js'))).toBe(false);
  });

  it('resolves all local relative asset and HTML links inside site/', () => {
    const files = listContentHtmlFiles();
    /** @type {string[]} */
    const broken = [];
    const localAttrRegex = /\b(?:href|src|poster|data-phone-src|data-lightbox-src|data-wf-video|data-wf-poster)="([^"]+)"/g;

    for (const file of files) {
      const html = fs.readFileSync(path.join(SITE_DIR, file), 'utf8');
      let match = localAttrRegex.exec(html);
      while (match) {
        const ref = match[1];
        if (!ref.startsWith('http://') && !ref.startsWith('https://') && !ref.startsWith('mailto:') && !ref.startsWith('#')) {
          const cleanRef = ref.split('#')[0].split('?')[0];
          if (cleanRef && !fs.existsSync(path.join(SITE_DIR, cleanRef))) {
            broken.push(`${file} -> ${ref}`);
          }
        }
        match = localAttrRegex.exec(html);
      }
    }

    expect(broken).toEqual([]);
  });

  it('enforces Store-First hygiene (no GitHub APK downloads outside releases.html)', () => {
    const files = listContentHtmlFiles();
    for (const file of files) {
      const html = fs.readFileSync(path.join(SITE_DIR, file), 'utf8');
      expect(html, `${file} must not advertise GitHub Signed APK`).not.toMatch(/GitHub Signed APK/i);
      if (file !== 'releases.html') {
        expect(html, `${file} should not host direct APK downloads`).not.toContain('releases/download/');
      }
    }
  });
});
