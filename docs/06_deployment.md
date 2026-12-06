# Deployment and launch

## Hosting platforms (all must use HTTPS)

- **Primary web host:** InfinityFree (`https://www.infinityfree.com`) serving static files uploaded 1-to-1 from `src/` into `htdocs/` over HTTPS (`TLSv1.3`).
- **Source repository & version backup:** GitHub (`https://github.com/Sbrld/tsis01-24B031982`), HTTPS-only.

## Public URL

- `https://24b031982.freedev.app`

## Release tag

- `v1.0`

## Launch date

- `2026-12-06`

## Screenshots

All verified live and milestone screenshots stored in `docs/evidence/`:

- `docs/evidence/first_output.png` — initial Stage 2 plain-white baseline prior to visual refactoring (`9b6ce5d`).
- `docs/evidence/deploy_en_desktop.png` — live English desktop view on `https://24b031982.freedev.app`.
- `docs/evidence/deploy_ru_desktop.png` — live Russian desktop view (`Сабырханов Альдаир`).
- `docs/evidence/deploy_kk_desktop.png` — live Kazakh desktop view (`Сабырханов Альдаир`, verified `cyrillic-ext` glyphs).
- `docs/evidence/deploy_mobile_375.png` — live `375px` mobile view confirming zero horizontal scrolling.
- `docs/evidence/mobile_menu_open.png` — live `375px` mobile navigation drawer opened via `data-testid="menu"`.
- `docs/evidence/projects_pipeline.png` — live CareerLens case study and interactive 5-stage ML Pipeline SVG diagram.
- `docs/evidence/skills_map.png` — live Interactive Skill Map canvas and categorized skill breakdown.
- `docs/evidence/form_validation_error.png` — live contact form inline validation error state.
- `docs/evidence/form_validation_pass.png` — live contact form local-only validation success banner and copyable draft.
- `docs/evidence/devtools_console_clean.png` — live Chrome DevTools Console confirming `0` errors and `0` CSP violations after the inline SVG favicon fix (`6be39b8`).

## Checks on hosted site

- **HTTPS & TLS:** Verified valid HTTPS certificate (`TLSv1.3`, `tlsAuthorized: true`) on `https://24b031982.freedev.app`.
- **Trilingual switching (`kk`, `ru`, `en`):** Verified instant switching across all 239 localized strings, dynamic `<html lang>` and `<title>`, corrected Cyrillic spelling (`Сабырханов Альдаир`), and `localStorage` persistence on reload.
- **Desktop & `375px` mobile layout:** Verified balanced Bento grids on desktop and single-column responsive stacking with zero horizontal overflow at `375px`, plus working mobile drawer toggle (`data-testid="menu"`).
- **Interactive features:** Verified Dark Lab / Paper Light theme toggle, Hero gradient-descent canvas, Interactive Skill Map node/cluster filtering, 5-stage CareerLens ML Pipeline SVG inspection, CLI Mini-Terminal commands, `⌘K` / `Ctrl+K` command palette, `TOP ↑` smooth scroll, and client-side contact form validation.
- **Console & CSP cleanliness:** Caught and resolved an InfinityFree `/favicon.ico` 404 redirect CSP error by adding an inline SVG data-URI favicon (`6be39b8`); re-verified `0` console errors in Chrome DevTools (`docs/evidence/devtools_console_clean.png`).

## Hosting limitations

1. **First-visit `?i=1` JavaScript anti-bot redirect:** InfinityFree free hosting enforces an automatic one-time JavaScript cookie check (`?i=1`) on initial visits; standard browsers redirect seamlessly, whereas non-browser HTTP clients (e.g., `curl` or headless scripts without cookie execution) receive an 848-byte interstitial instead of raw HTML.
2. **System-wide shared SSL and no custom HTTP security headers:** The free tier provides shared HTTPS certificates rather than custom SSL and does not allow custom server-level HTTP security headers (`Content-Security-Policy`, `Referrer-Policy`), so strict CSP (`connect-src 'none'`, `form-action 'none'`) and referrer policies are enforced via `<meta>` tags in `src/index.html`.
