---
id: 6
date: 2026-12-06
tool: Claude Code
model: Claude
stage: review
---
## Prompt summary

Conducted an independent Senior Frontend & UX code review in Claude Code against `src/` (`index.html`, `css/styles.css`, `js/i18n.js`, `js/icon-cloud.js`, `js/app.js`) and project requirements (`README.md`, `AGENTS.md`, `docs/01_requirements.md`, `docs/02_content_privacy.md`), auditing five areas: (1) typography scale, hierarchy, contrast, and hover/motion polish; (2) `<canvas>` performance, DPR scaling, and touch accessibility; (3) responsive edge cases at `320px`–`375px`, `640px`–`959px`, and `960px`–`1119px`; (4) WCAG 2.1 AA / 2.5.8 accessibility, ARIA semantics, anti-flash boot, input limits, and Content Security Policy (CSP); and (5) trilingual (`kk`/`ru`/`en`) copy quality and TSIS #01 scope compliance — classifying every recommendation (`R-01`–`R-27`) as **Accepted**, **Corrected**, or **Rejected**.

## Exact prompt

```text
Perform a rigorous Senior Frontend & UX code review of the static personal portfolio in `src/` against `README.md`, `AGENTS.md`, `docs/01_requirements.md`, and `docs/02_content_privacy.md`.

Audit five areas without breaking any TSIS #01 rules (`data-testid="lang-kk/ru/en/menu"`, all 8 `data-section` blocks, dynamic `<html lang>`, HTTPS-only assets, zero horizontal overflow at `375px`, verified facts only):
1. Visual typography hierarchy, contrast, and hover/motion ergonomics.
2. Interactive `<canvas>` performance, high-DPI rendering, and mouse/touch usability.
3. Responsive layout edge cases (`320px`–`375px` mobile, `640px`–`959px` tablet, `960px`–`1119px` RU/KK desktop nav).
4. Accessibility (WCAG 2.1 AA contrast, WCAG 2.5.8 tap targets, ARIA semantics, keyboard focus), anti-flash theme/language loading, input bounds, and Content Security Policy (CSP).
5. Linguistic accuracy, naturalness, and factual fidelity in Kazakh (`kk`), Russian (`ru`), and English (`en`), plus scope/section trimming recommendations for recruiter focus.

Provide numbered findings (`R-01`..`R-27`) with concrete fixes and file references so we can triage each item as Accepted, Corrected, or Rejected and record the evidence in `docs/05_ai_review.md`.
```

## Complete response

> Completed a structured Senior FE/UX review across `src/`, producing 27 actionable findings (`R-01`–`R-27`) grouped by domain:
>
> - **Typography, Hierarchy & Motion (`R-01`–`R-06`):**
>   - `R-01`: Replace ~30 ad-hoc font sizes and `< 0.75rem` mobile overrides with a disciplined CSS type scale (`--fs-xs` floor through `--fs-2xl`).
>   - `R-02`: Fix `h2`/`h3` scale inversion and promote `.hero-subtitle` to sans-serif including `"Fullstack & ML engineer"` in `kk`/`ru`/`en`.
>   - `R-03`: Introduce `--ink-2` high-contrast body text color with `max-width: 68ch` and `line-height: 1.6`.
>   - `R-04`: Consider removing accent monospace styling from section index numbers and CareerLens stat pills.
>   - `R-05`: Wrap `:hover` rules in `@media (hover: hover)`, add subtle tactile card lift and `:active` press feedback, and strengthen light-mode accent borders.
>   - `R-06`: Stagger scroll-reveal animations and apply `html.js` synchronously before paint.
> - **Canvas Performance & Ergonomics (`R-07`–`R-09`):**
>   - `R-07`: Normalize animation speed with delta-time (`dt`) and pause `requestAnimationFrame` via `IntersectionObserver` + `visibilitychange`.
>   - `R-08`: Slow/pause motion on hover, support pointer inertia, and add touch tap-to-inspect with localized touch hints.
>   - `R-09`: Cap DPR up to `3`, observe parent size with `ResizeObserver`, remove hardcoded `<canvas>` HTML dimensions, and improve dark-mode contrast.
> - **Responsive & Mobile `375px` (`R-10`–`R-13`):**
>   - `R-10`: Prevent orphaned Bento cards across tablet/desktop breakpoints and keep filtered project grids balanced (`repeat(auto-fit, ...)`).
>   - `R-11`: Prevent `960px`–`1119px` Russian/Kazakh desktop navbar crowding by hiding secondary brand metadata and tightening nav spacing.
>   - `R-12`: Raise mobile header button tap targets toward WCAG 2.5.8 (`>= 30px–36px`) without overflowing `375px`.
>   - `R-13`: Close `#mobile-nav` on outside `pointerdown` and `scroll`, and allow `.btn` wrapping at `320px`.
> - **Accessibility, Boot & Security (`R-14`–`R-23`):**
>   - `R-14`: Add synchronous external `src/js/boot.js` in `<head>` to eliminate theme and language paint flash.
>   - `R-15`: Fix form ARIA conflicts (remove duplicate `role="alert"` + `aria-live="polite"`, wire `aria-describedby`, add `#form-status` live region).
>   - `R-16`: Change project filter buttons from `role="tablist"`/`role="tab"` to `role="group"` + `aria-pressed` + `#projects-count` live region.
>   - `R-17`: Remove redundant `aria-pressed` on buttons whose labels already toggle, and use `<figure>`/`<figcaption>` semantics for visual widgets.
>   - `R-18`: Ensure visible `2px` `:focus-visible` outlines on form inputs and `>= 4.5:1` placeholder contrast.
>   - `R-19`: Self-host all web fonts and technology SVG icons locally instead of loading CDN assets.
>   - `R-20`: Keep `data-testid="menu"` visible on desktop viewports `>= 960px`.
>   - `R-21`: Add `maxlength` (`80`, `254`, `2000`) and localized upper-bound validation errors (`kk`/`ru`/`en`).
>   - `R-22`–`R-23`: Deduplicate shared CSS primitives and JS constants/validation control flow.
> - **Trilingual Copy (`kk`/`ru`/`en`) & Scope (`R-24`–`R-27`):**
>   - `R-24`: Fix Kazakh factual/idiomatic precision (`№ 178 лицей, Алматы` without unverified `"мамандандырылған"`, `"нобай"` for contact draft instead of `"жоба"`, complete CareerLens salary disclosure note, fix `"Gold Certificate сертификатымен"` tautology).
>   - `R-25`: Polish idiomatic Russian (`"Продолжить"`, `"Достижения"`, natural coursework description).
>   - `R-26`: Format `"1\u00A0176"` with non-breaking spaces in `ru`/`kk`, translate header metadata, unify casing, and simplify English `"Write a message"`.
>   - `R-27`: Trim academic/assignment-oriented sections (Lyceum No. 178, the 8 KBTU subjects list, Future Plans, Privacy & Data Notice, and client-side contact form) to make the portfolio shorter for recruiters.

## Output used

All triaged outcomes were implemented in `src/`, documented in `README.md`, and logged in `docs/05_ai_review.md` (committed in `82d45e1`):
- **Accepted (23 items: `R-01`–`R-03`, `R-05`–`R-18`, `R-21`–`R-26`):** Applied across `src/index.html`, `src/css/styles.css`, `src/js/boot.js`, `src/js/i18n.js`, `src/js/app.js`, and carried forward into the refactored canvas modules `src/js/gradient-field.js` and `src/js/embedding-space.js` in commit `82d45e1`.
- **Corrected (1 item: `R-19`):** Instead of bloating InfinityFree `htdocs` with self-hosted font/icon binary files, kept HTTPS Google Fonts CDN (`IBM Plex Sans`, `Golos Text`, `JetBrains Mono`) and added a strict `<meta http-equiv="Content-Security-Policy">` (`default-src 'self'`, explicit `fonts.googleapis.com` / `fonts.gstatic.com`, `connect-src 'none'`, `form-action 'none'`, `object-src 'none'`, zero inline scripts/styles) plus `strict-origin-when-cross-origin` referrer policy.
- **Rejected (3 items: `R-04`, `R-20`, `R-27`):** Preserved accent monospace section indices (`R-04`), kept `data-testid="menu"` hidden at `>= 960px` desktop with explicit documentation in `README.md` (`R-20`), and rejected deleting any mandatory TSIS #01 sections (`R-27`).

## Problems found

1. **Over-aggressive self-hosting recommendation (`R-19`):** Copying full Cyrillic + Latin font families and SVG icon bundles into `src/` would bloat InfinityFree `htdocs` deployment size and duplicate upstream assets when an explicit HTTPS-only strict CSP already locks down external origins and blocks all runtime network calls (`connect-src 'none'`).
2. **Desktop hamburger clutter (`R-20`):** Keeping `data-testid="menu"` permanently visible at `>= 960px` next to a full horizontal navigation bar creates redundant UI clutter on desktop; mobile viewports (`< 960px`, including `375px`) already expose it clearly.
3. **Scope conflict with mandatory TSIS #01 deliverables (`R-27`):** Removing Lyceum No. 178, the 8 KBTU subjects, Future Plans, Privacy & Data Notice, or the client-side contact form would violate `AGENTS.md`, `docs/01_requirements.md`, and `docs/requirements.csv` (which require all 8 `data-section` blocks and verified educational/privacy disclosures).
4. **Unverified modifier caught in Kazakh draft (`R-24`):** The review caught `"мамандандырылған"` before `"№ 178 лицей"` — an unverified modifier not present in the student's source-of-truth facts — and caught Kazakh `"жоба"` ambiguity for contact form draft preview.

## Changes made

- Implemented `R-01`–`R-03`, `R-05`–`R-18`, and `R-21`–`R-26` across `src/index.html`, `src/css/styles.css`, `src/js/boot.js`, `src/js/i18n.js`, `src/js/app.js`, and carried the `R-07`–`R-09` canvas lifecycle/DPR/touch/reduced-motion improvements directly into `src/js/gradient-field.js` and `src/js/embedding-space.js` (committed in `82d45e1`).
- Applied the corrected `R-19` security hardening (`Content-Security-Policy` + `referrer` meta tags in `src/index.html`, zero inline scripts/styles).
- Preserved `R-04` (signature monospace section accents), `R-20` (responsive mobile-only `data-testid="menu"` documented in `README.md`), and `R-27` (all 8 mandatory `data-section` blocks including KBTU + Lyceum No. 178, 8 subjects, Future Plans, Privacy & Data Notice, and client-side contact form).
- Recorded every finding, decision, rationale, and commit/file/test evidence in `docs/05_ai_review.md`.

## Verification sources

- **Git commit `82d45e1` (`82d45e1e409d377c22a442c1c6b945b31a42588d`):** Verified final state of `src/index.html`, `src/css/styles.css`, `src/js/boot.js`, `src/js/i18n.js`, `src/js/gradient-field.js`, `src/js/embedding-space.js`, `src/js/command-palette.js`, `src/js/app.js`, `README.md`, and `docs/05_ai_review.md`.
- **Node.js syntax, i18n, CSP & accessibility audit:** Verified `0` syntax errors across all 6 JS files, `239 / 239` `en`/`ru`/`kk` i18n key parity (including `R-24`–`R-26` linguistic fixes and `maxlength` validation messages), strict CSP with `connect-src 'none'`, `0` plain `http://` links, all 4 `data-testid`, and all 8 `data-section` hooks intact.
- **TSIS #01 requirements traceability check (`docs/01_requirements.md`, `docs/requirements.csv`, `AGENTS.md`):** Confirmed rejection of `R-27` kept 100% of mandatory content sections and verified student facts intact.
