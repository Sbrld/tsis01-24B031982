# Agent instructions

## Scope

This repository implements the TSIS #01 personal portfolio website for **Sabyrkhanov Aldair** (`24B031982`, KBTU, Information Systems, Group `Tue, 13 - 16`).

- **Stage 1 (Planning, Requirements, Privacy, Design):** Documentation, traceability CSV, licenses, and editable Mermaid/wireframe diagram sources under `docs/`, `README.md`, `AGENTS.md`, and `LICENSES.md`.
- **Stage 2+ (Implementation, Testing, Deployment):** Pure static website in `src/` supporting Kazakh (`kk`), Russian (`ru`), and English (`en`), deployed to InfinityFree over HTTPS (`https://24b031982.freedev.app`) with no authentication (`has_auth: false`).
- **Source-of-truth facts:** Use only verified facts provided by the student. Never invent grades, GPA, phone numbers, home addresses, personal emails, employers, or unverifiable metrics.

## Commands

Run all commands from the repository root (`c:\Users\Aldo\Desktop\tsis01-24B031982`) in PowerShell:

- **Serve static site locally (Python 3):**
  `python -m http.server 8000 --directory src`
- **Serve static site locally (Node.js):**
  `npx --yes serve src -l 8000`
- **Validate `docs/requirements.csv` schema and row counts:**
  `python -c "import csv; r=list(csv.DictReader(open('docs/requirements.csv', encoding='utf-8'))); print('Rows:', len(r), 'Headers:', list(r[0].keys()))"`
- **Check for unencrypted HTTP links (excluding local dev server):**
  `Select-String -Path README.md,AGENTS.md,LICENSES.md,docs\*.md,docs\*.csv,src\* -Pattern 'http[:][/][/]' | Where-Object { $_.Line -notmatch 'localhost|127\.0\.0\.1' }`
- **Check UTF-8 encoding and absence of placeholder markers:**
  `Select-String -Path README.md,AGENTS.md,LICENSES.md,docs\*.md,docs\*.csv,docs\diagrams\* -Pattern '\[[T]BD\]|[T]ODO|[F]IXME'`

## Conventions

- **Architecture:** Pure static semantic HTML5, modular CSS, and vanilla ES/JS directly in `src/` (`index.html`, `css/styles.css`, `js/app.js`, `js/i18n.js`, `js/icon-cloud.js`) so `src/` mirrors InfinityFree `htdocs/` 1-to-1 with zero build-step friction.
- **Visual design:** Restrained editorial engineer aesthetic (inspired by real developer portfolios such as Andrej Karpathy and Mihail Eric) — crisp typography, neutral high-contrast palette, generous whitespace, clear typographic hierarchy, zero generic purple-neon AI-slop gradients, and zero decorative emoji filler.
- **Interactive Tech Cloud:** Include an interactive 3D Tech Icon Cloud widget (inspired by Magic UI Icon Cloud, implemented in vanilla JS + Canvas or inline/HTTPS Simple Icons SVGs) inside the Skills/Intro area, paired with an accessible static skill list and `prefers-reduced-motion` support.
- **Multilingual content (`kk`, `ru`, `en`):** Keep all UI labels, headings, section copy, button labels, form validation errors, and `<title>` strings in modular i18n data (`src/js/i18n.js`). Avoid hardcoded untranslated strings in HTML or JS logic.
- **Encoding & formatting:** Save every file as UTF-8 (no BOM required) with clean line endings and valid CSV quoting whenever text fields contain commas.
- **Attribution:** Record every third-party font, icon set, or code/concept reference in `LICENSES.md`.

## Acceptance criteria

All of the following rules are mandatory and must pass automated and manual checks:

- **Public repository hygiene:** No secrets, passwords, API keys, tokens, test logins, or private personal data (no personal phone number, home address, IIN, or unpublished grades).
- **HTTPS everywhere:** All hosting platforms, external URLs, font stylesheets, and remote assets use `https://`.
- **Mandatory `data-testid` hooks on every main page:**
  - Language buttons: `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`.
  - Mobile menu button: `data-testid="menu"`.
- **Dynamic `<html lang>`:** Switching language immediately updates `<html lang>` to `kk`, `ru`, or `en` and updates visible page copy and `<title>`.
- **Mandatory `data-section` markers:** All eight content sections are present and labeled with exact attributes:
  `intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`.
- **HTML & accessibility fundamentals:**
  - `<meta charset="utf-8">` and `<meta name="viewport" content="width=device-width, initial-scale=1">` in `<head>`.
  - Meaningful, localized `<title>`.
  - Descriptive `alt` attribute on every `<img>` element (or `alt=""` with `aria-hidden="true"` strictly for purely decorative visuals).
  - Keyboard-navigable controls with visible focus styles and WCAG AA contrast.
- **Responsive layout at `375px`:** Zero horizontal scrolling (`document.documentElement.scrollWidth <= window.innerWidth`) at `375px` viewport width and across desktop viewports.
- **Client-side contact form:** Validates required fields and format locally with clear localized feedback in `kk`/`ru`/`en`, without storing or silently transmitting personal data to an undisclosed server.
- **No placeholders:** Documentation, CSV files, diagrams, and rendered pages contain zero unfinished placeholder markers or empty template sections.
