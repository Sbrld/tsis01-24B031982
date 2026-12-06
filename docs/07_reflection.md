# Reflection (400-600 words)

## From first prompt to launch

Building this portfolio from initial specification to a live trilingual site at `https://24b031982.freedev.app` took six structured iterations across planning, implementation, refactoring, external code review, debugging, and hosted verification. Starting from `docs/01_requirements.md`, `docs/requirements.csv`, and `docs/02_content_privacy.md` kept the scope anchored in verified facts before writing code. The first working build (`9b6ce5d`, captured in `docs/evidence/first_output.png`) satisfied every functional requirement as a clean static page, yet felt closer to a plain text document than an ML and fullstack engineering portfolio. Refactoring the interface into the Dark Lab and Paper Light Bento system (`82d45e1`) transformed both visual hierarchy and interactivity without introducing any build tools or framework bloat, keeping `src/` mirrored 1-to-1 with InfinityFree `htdocs/`.

Using AI tools accelerated layout prototyping, trilingual translation structure, and vanilla Canvas animation, while independent review in Claude Code (`ai/exchange-06.md`) caught subtle engineering flaws I had overlooked—including ARIA conflicts on form error labels, missing `maxlength` guards, paint flash before hydration, and an unverified Kazakh school modifier. At the same time, AI assistance required strict supervision: an intermediate redesign pass introduced placeholder links, a GPA field, and a stub-coefficient salary estimator that violated our factual integrity rules. Treating AI output as untrusted draft code until audited saved the project from shipping fabricated metrics.

## What I verified

Every requirement and acceptance criterion (`AC-01` through `AC-09`) was verified through both automated scripts and live browser testing. Node.js checks confirmed zero JavaScript syntax errors across all six modules, exact `239 / 239` translation key parity across Kazakh, Russian, and English, zero unencrypted HTTP URLs, zero remaining placeholders, and valid CSV and JSON artifacts. Crucially, inspecting the real deployed site caught two live defects that static analysis missed: my Cyrillic first name appeared as `Алдаир` instead of `Альдаир` (`05782d2`), and browsers requesting `/favicon.ico` hit InfinityFree's 404 redirect, triggering a CSP console error until fixed with an inline SVG data-URI favicon (`6be39b8`). I also verified zero horizontal scrolling at `375px`, smooth `TOP ↑` navigation, collision-free Skill Map labels, interactive CareerLens pipeline stages, and clean Chrome DevTools output.

## Remaining limitations

Three practical limitations remain. First, InfinityFree's free tier injects a one-time `?i=1` JavaScript anti-bot cookie check that passes cleanly in real browsers but blocks raw non-browser HTTP scrapers. Second, because free hosting disallows custom HTTP response headers, Content Security Policy is enforced via `<meta>` tags rather than server headers, and the contact form validates locally without a backend mail relay. Third, while an external peer reviewed the live site positively and highlighted the Interactive Skill Map, broader cross-browser usability testing across additional mobile devices and assistive technologies remains future work.

## Next improvement

My immediate next improvement is publishing a reproducible, hosted interactive demo for CareerLens backed by real exported 5-fold cross-validation model metrics from the 1,176-vacancy dataset, alongside moving static deployment to a host supporting custom HTTP security headers and zero anti-bot interstitials. I also plan to add automated Playwright regression tests across desktop and `375px` mobile viewports in CI so every future language or layout update is verified before release.
