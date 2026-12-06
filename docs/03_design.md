# Design

## Sitemap and wireframes

- **Sitemap:** [docs/diagrams/sitemap.mmd](diagrams/sitemap.mmd) — maps the site entry point (`https://24b031982.freedev.app`), persistent header navigation (`lang-kk`, `lang-ru`, `lang-en`, mobile `menu`), all eight semantic sections (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`), interactive modules (3D Tech Icon Cloud, client-side contact validator), and external HTTPS link (`https://github.com/Sbrld`).
- **Low-fidelity wireframes:** [docs/diagrams/wireframes.md](diagrams/wireframes.md) — defines desktop (`>= 1024px`) and narrow mobile (`375px`) layouts, section cadence, sticky header behavior, Skills + 3D Tech Icon Cloud grid placement, and zero-horizontal-overflow constraints.

## UML diagrams

- **Component diagram:** [docs/diagrams/component.mmd](diagrams/component.mmd) — illustrates static file boundaries inside `src/` (`index.html`, `css/styles.css`, `js/app.js`, `js/i18n.js`, `js/icon-cloud.js`), browser runtime interfaces (`DOM`, `localStorage`, Canvas/SVG renderer), external HTTPS resources (Google Fonts, Simple Icons), and 1-to-1 deployment onto InfinityFree `htdocs`.
- **Sequence diagram:** [docs/diagrams/sequence.mmd](diagrams/sequence.mmd) — traces three core user interactions: (1) language switching (`lang-kk`/`lang-ru`/`lang-en`) updating `<html lang>`, DOM nodes, `<title>`, and `localStorage`; (2) mobile navigation drawer toggling via `data-testid="menu"`; and (3) client-side contact form validation and feedback rendering.

## Architecture and page structure

The website follows a **zero-build static architecture** directly inside `src/` so that uploading `src/` to InfinityFree `htdocs/` requires no bundler, transpiler, or server runtime (`has_auth: false`):

```text
src/
├── index.html                 # Semantic HTML5 document with all 8 data-section landmarks, CSP & JSON-LD
├── og-image.png               # Static 1200x630 Open Graph preview card
├── sitemap.xml                # Static HTTPS sitemap
├── css/
│   └── styles.css             # Lab notebook / editorial tokens (Dark #0B0D10 & Paper Light #F4F1EA)
└── js/
    ├── boot.js                # Synchronous head boot script (saved theme & anti-flash i18n-pending)
    ├── i18n.js                # Modular en, ru, kk translation dictionaries (source of truth)
    ├── gradient-field.js      # Hero Canvas 2D loss-landscape contour & gradient-descent particle field
    ├── embedding-space.js     # Interactive Skill Map grouped by domain and project usage
    ├── command-palette.js     # Native <dialog> ⌘K / Ctrl+K command palette
    └── app.js                 # Language switch, theme toggle, deterministic scroll-spy, mobile nav & form validation
```

### Semantic page structure

- `<head>` contains `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1">`, localized `<title>`, description meta tag, HTTPS Google Fonts (`Inter`, `JetBrains Mono`) with system fallbacks, and `css/styles.css`.
- `<a class="skip-link" href="#main">` enables keyboard users to skip navigation.
- `<header>` holds the site brand mark (`Sabyrkhanov Aldair`), desktop anchor navigation, language switcher (`data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`), and mobile menu button (`data-testid="menu"`).
- `<main id="main">` contains exactly eight semantic `<section>` elements in logical reading order:
  1. `<section id="intro" data-section="intro">` — Editorial bio, seeking-internships status line, categorized skills (**Languages:** Python, TypeScript, JavaScript, HTML/CSS; **Backend:** FastAPI, Django, DRF, REST API, JWT; **Frontend:** React, Angular, Tailwind CSS, Vite; **Data/ML:** pandas, NumPy, scikit-learn, Jupyter, NLP, cross-validation; **Tools:** Git / GitHub, Docker, Vitest), and the interactive **3D Tech Icon Cloud** widget.
  2. `<section id="education" data-section="education">` — KBTU (Information Systems, 3rd year) and Lyceum No. 178, Almaty.
  3. `<section id="subjects" data-section="subjects">` — Compact structured grid/list of all 8 completed KBTU courses.
  4. `<section id="activities" data-section="activities">` — Sports/hobbies (gym/strength training, football with friends, swimming) and academic self-study (nFactorial Data Science Gold Certificate, Google Machine Learning Crash Course in progress).
  5. `<section id="projects" data-section="projects">` — Four structured engineering cards (CareerLens, FindIt, Smart Campus Room Checker, Data Science Projects) with clear stack tags, role/scope tags, and methodology notes.
  6. `<section id="plans" data-section="plans">` — Focused roadmap for Data Science growth, internships, and practical fullstack/ML engineering.
  7. `<section id="contact" data-section="contact">` — Public GitHub link (`https://github.com/Sbrld`) alongside a locally validated contact form.
  8. `<section id="privacy" data-section="privacy">` — Plain-language disclosure of omitted private fields, `localStorage` usage, and client-side form scope.
- `<footer>` displays copyright/student attribution, HTTPS repository link, and quick back-to-top anchor.

### Visual aesthetic direction & final interactive modules

The implemented interface follows a **"Lab notebook / model card" editorial aesthetic**:

- **Palette:** Primary Dark Lab theme (`#0B0D10` background, `#12151A` surface cards with subtle `inset 0 1px 0 rgba(255,255,255,0.06)` top highlights, `#232830` hairline borders, `#F3F4F6` headings, `#D1D5DB` body text, single Signal Orange accent `#FF7A45`, plus `#4CC3D9` cyan / `#5B6B7F` steel for data visuals) paired with a toggleable Paper Light theme (`#F4F1EA` background, `#111827` headings, `#374151` body, `#C2410C` AA-darkened accent).
- **Layout & typography:** Full-width section headers above balanced 2-column / 2×2 / 3-column Bento grids (zero empty left voids), `64px` desktop / `44px` mobile vertical rhythm, `IBM Plex Sans` (display/headings: `h2` `clamp(1.85rem, 3.2vw, 2.4rem)`, card `h3` `1.2rem–1.3rem`), `Golos Text` (`17px` desktop / `16px` mobile, `line-height: 1.62`), and `JetBrains Mono` (`0.8125rem` / `13px` floor) loaded over HTTPS Google Fonts with full Kazakh/Russian `cyrillic-ext` coverage.
- **Interactive engineering modules:**
  - `src/js/gradient-field.js` — Hero loss-landscape contour field with downhill particles, cursor local minimum, DPR <= 2, offscreen/hidden-tab pausing, and static contour fallback under `prefers-reduced-motion`.
  - `src/js/embedding-space.js` — Interactive Skill Map grouped by domain and project usage with dynamic 6-candidate label collision avoidance, hover/tap project-proof tooltips, clickable group-to-project highlighting (zero initial dimming), and an accessible 2×2 Bento skill breakdown directly underneath.
  - **CareerLens Interactive ML Pipeline SVG Diagram** (`src/index.html` + `src/js/app.js`) — 5-stage horizontal-to-vertical vector pipeline (`1,176 KZ IT Vacancies` -> `Cleaning & ~31% Salary Filter` -> `NLP Skill Extraction` -> `5-Fold CV` -> `FastAPI + React Report`) with interactive click/hover technical details in `kk`, `ru`, and `en`.
  - **Compact Interactive CLI Mini-Terminal** (`src/index.html` + `src/js/app.js`) — Preset command chips and live input supporting `whoami`, `stack`, `projects`, `plans`, `help`, and `clear` in all three languages.
  - `src/js/command-palette.js` — Keyboard-first `⌘K` / `Ctrl+K` `<dialog>` palette for section navigation, GitHub/CareerLens links, theme toggling, and language switching.

## Navigation

- **Sticky top bar:** Fixed/sticky `<header>` stays accessible while scrolling without obscuring anchored section headings (`scroll-margin-top` applied to all sections).
- **Desktop (`>= 769px`):** Single-row layout with name/brand on the left, concise section links in the center, and the `KK | RU | EN` language switcher on the right.
- **Mobile (`<= 768px`, verified at `375px`):** Brand and compact `KK | RU | EN` switcher remain directly accessible in the header bar alongside the menu toggle button (`data-testid="menu"`, `aria-expanded`, `aria-controls="mobile-nav"`). Activating `data-testid="menu"` opens an inline collapsible drawer listing all 8 section links; selecting a link or pressing `Escape` closes the drawer smoothly.
- **Zero horizontal overflow:** All flex/grid containers wrap cleanly (`min-width: 0`, `overflow-wrap: break-word`), ensuring `scrollWidth <= innerWidth` at `375px`.

## Language switching

- **Controls:** Three dedicated `<button type="button">` elements rendered in the header on every main page with exact attributes `data-testid="lang-kk"`, `data-testid="lang-ru"`, and `data-testid="lang-en"`.
- **State management:** `src/js/app.js` loads translations from `src/js/i18n.js` (`TRANSLATIONS.kk`, `TRANSLATIONS.ru`, `TRANSLATIONS.en`).
- **DOM update cycle:** Clicking a language button executes `setLanguage(lang)`:
  1. Validates `lang` against `["kk", "ru", "en"]`.
  2. Updates `document.documentElement.lang = lang` (`<html lang>`).
  3. Updates `document.title` to the localized page title.
  4. Replaces text of all `[data-i18n]` elements via `textContent` and localized attributes (`aria-label`, `placeholder`, `alt`) via `[data-i18n-attr]`.
  5. Updates `aria-pressed="true"` / active styling on the selected language button.
  6. Re-renders any currently displayed contact validation state in the newly active language.
  7. Saves `lang` to `localStorage` inside a `try/catch` block.

## Storage

- **Client-side only (`localStorage`):** Two non-sensitive UI preference keys (`portfolio_lang`: `"kk"` | `"ru"` | `"en"` and `portfolio_theme`: `"dark"` | `"light"`) persist across reloads, booted synchronously in `src/js/boot.js` to prevent visual flash. If `localStorage` is disabled, the app degrades gracefully to in-memory state.
- **No cookies, no tracking, no backend DB:** The site sets zero HTTP/JS cookies, includes zero analytics SDKs, has no authentication (`has_auth: false`), and keeps contact form drafts solely in transient DOM memory.

## Design decisions and trade-offs

| # | Decision | Alternatives considered | Trade-offs & rationale |
| --- | --- | --- | --- |
| **DD-01** | **Pure static semantic HTML + CSS + vanilla JS in `src/`** | React + Vite SPA, Next.js static export, or Jekyll/Hugo | **Chosen:** Zero build tooling, zero npm vulnerability maintenance, fastest load time, and `src/` uploads 1-to-1 to InfinityFree `htdocs/`. **Trade-off:** Manual DOM wiring for i18n and the 3D icon cloud instead of component templating, which is acceptable and cleaner for an 8-section portfolio. |
| **DD-02** | **Single-page sectioned site with modular JS i18n dictionary (`src/js/i18n.js`)** | Three separate HTML trees (`/kk/`, `/ru/`, `/en/`) | **Chosen:** Instant in-place language switching without page reloads, zero drift in HTML structure or `data-testid`/`data-section` hooks across languages, and simpler maintenance. **Trade-off:** Requires JavaScript enabled for switching away from the default language; mitigated by shipping valid semantic default-language copy directly in `index.html`. |
| **DD-03** | **Client-side validated contact form + public HTTPS GitHub link** | Exposing personal email via `mailto:` or integrating a third-party SaaS form endpoint | **Chosen:** Protects personal email from spam harvesters, requires no third-party tracking/account secrets, and remains transparent about static hosting limitations by generating a validated copyable message draft alongside the GitHub link. **Trade-off:** Visitors cannot auto-deliver an email in one click; acceptable because GitHub is the primary public engineering channel. |
| **DD-04** | **Vanilla JS 2D-projected 3D Fibonacci-sphere Tech Icon Cloud (`<canvas>`) + static semantic skill list** | Heavy Three.js/WebGL bundle or React Magic UI component | **Chosen:** Delivers the tactile 3D icon-cloud visual polish in <150 lines of dependency-free JS while staying lightweight, respecting `prefers-reduced-motion`, and keeping all skills fully accessible to screen readers and mobile users via the accompanying structured list. **Trade-off:** Simpler shading than WebGL, which fits the restrained editorial aesthetic better anyway. |

## Reused components

All external assets are logged in [LICENSES.md](../LICENSES.md):

1. **Google Fonts — `IBM Plex Sans`, `Golos Text`, & `JetBrains Mono` (`SIL OFL-1.1`):** Loaded via HTTPS (`https://fonts.googleapis.com`) with native system font fallbacks and full `cyrillic-ext` (Kazakh/Russian) coverage.
2. **All interactive visuals and UI modules** (`gradient-field.js`, `embedding-space.js`, `command-palette.js`, `app.js`) are 100% self-authored dependency-free vanilla JavaScript.
