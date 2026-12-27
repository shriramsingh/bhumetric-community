// @ts-check

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

const require = createRequire(import.meta.url);
/** @type {typeof import('../site/scripts/locales/en.js')} */
const en = require('../site/scripts/locales/en.js');
/** @type {typeof import('../site/scripts/locales/hi.js')} */
const hi = require('../site/scripts/locales/hi.js');
/** @type {typeof import('../site/scripts/components/domUtils.js')} */
const domUtils = require('../site/scripts/components/domUtils.js');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_DIR = path.resolve(__dirname, '../site');

/**
 * @description Recursively flattens a nested locale dictionary into sorted dotted keys.
 * @param {Record<string, any>} obj Locale object.
 * @param {string} [prefix] Accumulated key prefix.
 * @returns {string[]} Sorted dotted key list.
 */
function flattenLocaleKeys(obj, prefix) {
  /** @type {string[]} */
  const keys = [];
  for (const [k, value] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      keys.push(...flattenLocaleKeys(value, full));
    } else {
      keys.push(full);
    }
  }
  return keys.sort();
}

/**
 * @description Lists all content HTML files inside site/ excluding search-console tokens.
 * @returns {string[]} HTML filenames.
 */
function listContentHtmlFiles() {
  return fs.readdirSync(SITE_DIR).filter((name) => name.endsWith('.html') && !name.startsWith('google'));
}

describe('Website i18n parity and HTML key coverage', () => {
  const enKeys = flattenLocaleKeys(en);
  const hiKeys = flattenLocaleKeys(hi);

  it('contains plain UTF-8 text without encoded \\uXXXX escape sequences', () => {
    for (const relPath of ['../site/scripts/locales/en.js', '../site/scripts/locales/hi.js']) {
      const raw = fs.readFileSync(path.resolve(__dirname, relPath), 'utf8');
      expect(raw, `${relPath} should use readable UTF-8 instead of \\uXXXX`).not.toMatch(/\\u[0-9a-fA-F]{4}/);
    }
  });

  it('maintains identical key paths across en.js and hi.js', () => {
    const missingInHi = enKeys.filter((k) => !hiKeys.includes(k));
    const missingInEn = hiKeys.filter((k) => !enKeys.includes(k));
    expect(missingInHi).toEqual([]);
    expect(missingInEn).toEqual([]);
  });

  it('contains non-empty string values for every locale key in EN and HI', () => {
    for (const key of enKeys) {
      const enVal = domUtils.resolveLocaleValue(en, key);
      const hiVal = domUtils.resolveLocaleValue(hi, key);
      expect(typeof enVal, `Missing EN key: ${key}`).toBe('string');
      expect((enVal || '').trim().length, `Empty EN key: ${key}`).toBeGreaterThan(0);
      expect(typeof hiVal, `Missing HI key: ${key}`).toBe('string');
      expect((hiVal || '').trim().length, `Empty HI key: ${key}`).toBeGreaterThan(0);
    }
  });

  it('resolves every data-i18n and data-i18n-attr key across all site/*.html files', () => {
    const files = listContentHtmlFiles();
    expect(files.length).toBeGreaterThanOrEqual(18);

    /** @type {string[]} */
    const missingKeys = [];
    const keyRegex = /\bdata-i18n="([a-zA-Z0-9_.]+)"/g;
    const attrRegex = /\bdata-i18n-attr="([^"]+)"/g;

    for (const file of files) {
      const html = fs.readFileSync(path.join(SITE_DIR, file), 'utf8');
      let match = keyRegex.exec(html);
      while (match) {
        if (domUtils.resolveLocaleValue(en, match[1]) === null || domUtils.resolveLocaleValue(hi, match[1]) === null) {
          missingKeys.push(`${file}: data-i18n="${match[1]}"`);
        }
        match = keyRegex.exec(html);
      }

      let attrMatch = attrRegex.exec(html);
      while (attrMatch) {
        for (const pair of attrMatch[1].split(';')) {
          const idx = pair.indexOf(':');
          if (idx > 0) {
            const key = pair.slice(idx + 1).trim();
            if (domUtils.resolveLocaleValue(en, key) === null || domUtils.resolveLocaleValue(hi, key) === null) {
              missingKeys.push(`${file}: data-i18n-attr key "${key}"`);
            }
          }
        }
        attrMatch = attrRegex.exec(html);
      }
    }

    expect(missingKeys).toEqual([]);
  });

  it('keeps data-lang-block EN and HI blocks balanced on bilingual prose pages', () => {
    const files = listContentHtmlFiles();
    for (const file of files) {
      if (file === 'index.html') continue;
      const html = fs.readFileSync(path.join(SITE_DIR, file), 'utf8');
      const enCount = (html.match(/data-lang-block="en"/g) || []).length;
      const hiCount = (html.match(/data-lang-block="hi"/g) || []).length;
      if (enCount > 0 || hiCount > 0) {
        expect(enCount, `${file} EN/HI block mismatch`).toBe(hiCount);
      }
    }
  });
});
