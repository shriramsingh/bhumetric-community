# BhuMetric Community Portal — Agent Rules & Architecture Guidelines

> [!IMPORTANT]
> Permanent engineering rules for `bhumetric-community` (`https://shriramsingh.github.io/bhumetric-community/`).

1. **Primary Standard:** Follow `docs/code-instructions.md` (`Rules 1–6`) at all times.
2. **Store-First Funnel & No Pending Promises:** Primary install CTAs MUST highlight **PhonePe Indus Appstore** (`~21 MB`), keeping `~157 MB` universal APKs inside collapsed fallback verification (`releases.html#fallback-installer`) with SHA-256 verification. Never publish "pending/rolling out soon" copy about Indus Appstore on the site.
3. **Zero Proprietary Leaks:** This repository is the **public** product showcase, release hub, legal portal, and static field calculators (`./site`). Never copy private React Native / Skia / native PDF rendering source files into this repository.
4. **Always Ask Before Editing / Pushing:** Present plans before editing files when starting a new change, always work on local `dev` first, verify visually via browser QA + `npm run verify`, and NEVER run `git push` or merge to `main` without explicit user permission.
5. **Component Discipline:** Use `src/components/` + `npm run sync:components` for repeated HTML headers, footers, sticky bars, and CTA strips; verify zero drift with `npm run verify`.
