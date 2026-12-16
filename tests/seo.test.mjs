// @ts-check
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SITE_DIR = path.resolve(__dirname, '../site');
const SITE_ORIGIN = 'https://shriramsingh.github.io/bhumetric-community/';
const MIN_TITLE_CHARS = 15;
const MAX_TITLE_CHARS = 65;
const MIN_DESCRIPTION_CHARS = 60;
const MAX_DESCRIPTION_CHARS = 160;

/** @type {Record<string, string>} */
const NAMED_ENTITIES = {
  amp: '&',
  quot: '"',
  apos: "'",
  lt: '<',
  gt: '>',
  middot: '·',
  ndash: '–',
  mdash: '—',
  times: '×',
  minus: '−',
  rarr: '→',
  larr: '←',
  nearr: '↗',
  nbsp: ' ',
};

/**
 * Decodes common named and numeric HTML entities into rendered characters.
 *
 * @param {string} value Raw HTML attribute or element text.
 * @returns {string} Decoded plain-text string.
 */
function decodeHtmlEntities(value) {
  return value.replace(
    /&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,
    (match, /** @type {string} */ token) => {
      const lower = token.toLowerCase();
      if (lower.startsWith('#x')) {
        return String.fromCodePoint(parseInt(lower.slice(2), 16));
      }
      if (lower.startsWith('#')) {
        return String.fromCodePoint(parseInt(lower.slice(1), 10));
      }
      return NAMED_ENTITIES[lower] ?? match;
    }
  );
}

/**
 * Lists public HTML page filenames under `site/`, excluding Search Console tokens.
 *
 * @returns {string[]} Sorted list of HTML filenames.
 */
function listSitePages() {
  return fs
    .readdirSync(SITE_DIR)
    .filter(
      (name) => name.endsWith('.html') && !/^google[a-f0-9]+\.html$/i.test(name)
    )
    .sort();
}

/**
 * Reads an HTML file as UTF-8.
 *
 * @param {string} fileName HTML filename relative to `site/`.
 * @returns {string} File HTML contents.
 */
function readSiteHtml(fileName) {
  return fs.readFileSync(path.join(SITE_DIR, fileName), 'utf8');
}

/**
 * Extracts `<meta ...>` tag `content` regardless of attribute ordering.
 *
 * @param {string} html Document HTML source.
 * @param {'name' | 'property'} attrKey Meta attribute key.
 * @param {string} attrVal Expected attribute value.
 * @returns {string | null} Decoded attribute content if present, otherwise null.
 */
function getMetaContent(html, attrKey, attrVal) {
  const escapedVal = attrVal.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const direct = new RegExp(
    `<meta\\b[^>]*\\b${attrKey}=["']${escapedVal}["'][^>]*\\bcontent=["']([^"']*)["']`,
    'i'
  );
  const reverse = new RegExp(
    `<meta\\b[^>]*\\bcontent=["']([^"']*)["'][^>]*\\b${attrKey}=["']${escapedVal}["']`,
    'i'
  );
  const match = html.match(direct) ?? html.match(reverse);
  return match ? decodeHtmlEntities(match[1].trim()) : null;
}

describe('On-site SEO invariants', () => {
  const pages = listSitePages();
  const indexablePages = pages.filter((file) => file !== '404.html');

  it('covers expected public HTML pages', () => {
    expect(pages.length).toBeGreaterThanOrEqual(18);
    expect(pages).toContain('index.html');
    expect(pages).toContain('404.html');
  });

  it('enforces exactly one semantic <h1> on every HTML page', () => {
    for (const page of pages) {
      const html = readSiteHtml(page);
      const h1Matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) ?? [];
      expect(
        h1Matches.length,
        `${page} should contain exactly one <h1>, found ${h1Matches.length}`
      ).toBe(1);
    }
  });

  it('enforces SERP-safe decoded <title> lengths on every page', () => {
    for (const page of pages) {
      const html = readSiteHtml(page);
      const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
      expect(titleMatch, `${page} missing <title>`).not.toBeNull();
      const title = decodeHtmlEntities((titleMatch?.[1] ?? '').trim());
      expect(
        title.length,
        `${page} <title> too short (${title.length}): "${title}"`
      ).toBeGreaterThanOrEqual(MIN_TITLE_CHARS);
      expect(
        title.length,
        `${page} <title> too long (${title.length} > ${MAX_TITLE_CHARS}): "${title}"`
      ).toBeLessThanOrEqual(MAX_TITLE_CHARS);
    }
  });

  it('enforces non-truncated description, og:description, and twitter:description on indexable pages', () => {
    for (const page of indexablePages) {
      const html = readSiteHtml(page);
      const metaDesc = getMetaContent(html, 'name', 'description');
      const ogDesc = getMetaContent(html, 'property', 'og:description');
      const twDesc = getMetaContent(html, 'name', 'twitter:description');

      for (const [label, val] of [
        ['meta[name=description]', metaDesc],
        ['meta[property=og:description]', ogDesc],
        ['meta[name=twitter:description]', twDesc],
      ]) {
        expect(val, `${page} missing ${label}`).not.toBeNull();
        const text = /** @type {string} */ (val);
        expect(
          text.length,
          `${page} ${label} too short (${text.length}): "${text}"`
        ).toBeGreaterThanOrEqual(MIN_DESCRIPTION_CHARS);
        expect(
          text.length,
          `${page} ${label} exceeds ${MAX_DESCRIPTION_CHARS} chars (${text.length}): "${text}"`
        ).toBeLessThanOrEqual(MAX_DESCRIPTION_CHARS);
      }
    }
  });

  it('enforces canonical links and robots directives across indexable and 404 pages', () => {
    for (const page of indexablePages) {
      const html = readSiteHtml(page);
      const robots = getMetaContent(html, 'name', 'robots');
      expect(robots, `${page} missing meta[name=robots]`).toContain('index');
      expect(robots, `${page} should allow follow`).toContain('follow');

      const canonicalMatch = html.match(
        /<link\b[^>]*\brel=["']canonical["'][^>]*\bhref=["']([^"']+)["']/i
      );
      expect(canonicalMatch, `${page} missing canonical link`).not.toBeNull();
      const expectedHref =
        page === 'index.html' ? SITE_ORIGIN : `${SITE_ORIGIN}${page}`;
      expect(canonicalMatch?.[1]).toBe(expectedHref);
    }

    const notFoundRobots = getMetaContent(
      readSiteHtml('404.html'),
      'name',
      'robots'
    );
    expect(notFoundRobots).toContain('noindex');
  });

  it('validates all JSON-LD blocks and requires non-empty alt text on every image', () => {
    for (const page of pages) {
      const html = readSiteHtml(page);
      const jsonLdScripts = [
        ...html.matchAll(
          /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
        ),
      ];
      for (const script of jsonLdScripts) {
        expect(
          () => JSON.parse(script[1].trim()),
          `${page} has invalid JSON-LD`
        ).not.toThrow();
      }

      const imgs = [...html.matchAll(/<img\b([^>]*)>/gi)];
      for (const img of imgs) {
        const altMatch = img[1].match(/\balt=["']([^"']*)["']/i);
        expect(
          altMatch && altMatch[1].trim().length > 0,
          `${page} has <img> without non-empty alt: <img${img[1]}>`
        ).toBe(true);
      }
    }
  });

  it('keeps sitemap.xml and robots.txt aligned with all indexable pages', () => {
    const robotsTxt = fs.readFileSync(path.join(SITE_DIR, 'robots.txt'), 'utf8');
    expect(robotsTxt).toContain(`Sitemap: ${SITE_ORIGIN}sitemap.xml`);

    const sitemapXml = fs.readFileSync(
      path.join(SITE_DIR, 'sitemap.xml'),
      'utf8'
    );
    const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
      m[1].trim()
    );
    const lastmods = [
      ...sitemapXml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g),
    ].map((m) => m[1].trim());

    const expectedLocs = indexablePages
      .map((page) => (page === 'index.html' ? SITE_ORIGIN : `${SITE_ORIGIN}${page}`))
      .sort();

    expect([...locs].sort()).toEqual(expectedLocs);
    expect(lastmods.length).toBe(locs.length);
    for (const d of lastmods) {
      expect(d).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});
