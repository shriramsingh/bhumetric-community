# BhuMetric Community Portal — Code Instructions (Static Web + Reusable Components + Vitest)

> [!IMPORTANT]
> These engineering standards mirror `LandMappingApps/docs/code-instructions.md` (`Rules 1–6`) for the public BhuMetric website and component generator under `bhumetric-community/`.

---

## Rule 1: Zero Hardcoded UI Strings, Magic Colors, or Formula Literals
- **UI Text & Translations:** Every interactive string, navbar item, footer label, button caption, calculator output label, and dynamic state (`Copied`, `Play`/`Pause`) MUST come from `site/scripts/locales/en.js` and `site/scripts/locales/hi.js`, with exact key parity verified by `tests/i18n.test.js`.
- **HTML Static Copy:** Long prose sections use balanced `data-lang-block="en"` / `data-lang-block="hi"` blocks or `data-i18n` attributes backed by locale keys so both languages stay crawlable by search engines and switch synchronously without network flash.
- **Constants & Design Tokens:**
  - JS URLs, storage keys, bounds (`4.0..9.0` Haath), conversion factors, and UI timing delays live in `site/scripts/constants/config.js`.
  - CSS palette colors live in `:root` variables in `site/styles/styles.css`.

---

## Rule 2: Pure Core Isolation & Devanagari Digit Normalization
- Files in `site/scripts/constants/`, `site/scripts/core/`, and `site/scripts/locales/` MUST have **zero DOM (`window`, `document`) references** inside core calculation logic, enforced at compile time via `tsconfig.core.json` (`tsc -p tsconfig.core.json --noEmit`).
- **Exact Math Parity:** Land unit conversions (`1 Haath = 1.5 ft`, `1 Dhur = Lagga^2 sq.ft`, `20 Dhur = 1 Katha`, `20 Katha = 1 Bigha`, `1 Decimal = 435.6 sq.ft`) MUST match `regionalUnits.ts` in 64-bit floating-point, rounding only at the display formatting layer.
- **Devanagari Digit Normalization:** Numeric parsers MUST run `normalizeDigits()` (`०–९` -> `0–9`) before `parseFloat()` so Hindi inputs calculate accurately.

---

## Rule 3: Mandatory JSDoc & TypeScript `@ts-check`
- Every `.js`/`.mjs` module starts with `// @ts-check`.
- Every exported or module function, component generator, and controller MUST include a JSDoc block (`@description`, `@param`, `@returns`).

---

## Rule 4: Non-Destructive Browser Error Boundaries
- Guard `localStorage`, `navigator.clipboard`, DOM lookups, video `.play()` promises, and locale key fallbacks cleanly (`try/catch` + defensive null checks) so embedded webviews, `file://` inspection, or restricted storage never throws uncaught errors.

---

## Rule 5: Reusable Components & Zero Duplication
- **Layout Components (`src/components/`):** Never hand-copy `<header>`, `<footer>`, `<div class="cta-strip">`, or `<div class="mobile-sticky-bar">` across HTML files. Edit canonical sources in `src/components/` and run `npm run sync:components` cleanly into `site/*.html` markers.
- **Browser UI Components (`site/scripts/components/`):** Keep components small and single-purpose (`I18nController`, `LaggaCalculatorWidget`, `WorkflowTourPlayer`, `AccordionGroup`, `FilterBar`, `CopyButtonGroup`, `MediaPreviewModal`, `MobileNavDrawer`, `ScrollTopButton`). Extract shared helpers whenever logic repeats.

---

## Rule 6: Zero Copyleft, Clean Tooling & Mandatory Verification
- NEVER run `npm install --legacy-peer-deps` or `--force`. Keep dev dependencies limited to MIT/Apache-2.0 (`typescript`, `vitest`, `@types/node`) outside `./site` (ignored in Git, excluded from GitHub Pages artifact upload).
- Run `npm run verify` (`check:components` + `typecheck` + `test`) and visual browser QA before committing any website update.
