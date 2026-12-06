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
├── index.html          # Semantic HTML5 document with all 8 data-section landmarks
├── css/
│   └── styles.css      # Design tokens, responsive grid/flex rules, editorial typography
└── js/
    ├── i18n.js         # Modular kk, ru, en translation dictionaries (source of truth)
    ├── icon-cloud.js   # Vanilla JS 3D Tech Icon Cloud (Fibonacci sphere + reduced motion)
    └── app.js          # Language switcher, mobile menu, contact validation, DOM wiring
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

### Visual aesthetic direction

The interface uses a **restrained, editorial engineer aesthetic** inspired by minimalist developer portfolios (such as Andrej Karpathy and Mihail Eric):

- **Palette:** High-contrast neutral surfaces (crisp off-white `#FAFAFA` / white `#FFFFFF` backgrounds, deep charcoal `#111827` primary text, muted slate `#4B5563` secondary text, subtle `#E5E7EB` hairline borders, and a single restrained cobalt/ink accent `#1D4ED8` for links and active states).
- **Typography:** `Inter` for crisp body/heading legibility and `JetBrains Mono` for section indices, tech tags, dates, and code-like metadata, with disciplined line lengths (`65–75ch`) and generous vertical rhythm.
- **Anti-patterns avoided:** Zero generic purple-neon AI-slop gradients, zero glassmorphic bloat, zero pulsing badges, and zero decorative emoji filler.

### Interactive 3D Tech Icon Cloud widget

Placed beside/below the categorized skills list inside `data-section="intro"`, inspired conceptually by Magic UI Icon Cloud:

- **Implementation:** Pure vanilla JS (`src/js/icon-cloud.js`) distributing ~18 core technology icons (Python, TypeScript, JavaScript, FastAPI, Django, React, Angular, Tailwind CSS, Vite, PostgreSQL, pandas, NumPy, scikit-learn, Jupyter, Git, GitHub, Docker, Vitest) evenly on a 3D Fibonacci sphere projected onto an HTML `<canvas>` (or responsive SVG sprite layer) using HTTPS Simple Icons SVGs (`https://cdn.simpleicons.org/...`) with clean crisp text-badge fallback if an image fails to load.
- **Interaction & accessibility:** Gentle idle rotation and subtle pointer tilt on hover/drag without capturing vertical page scroll on touchscreens; pauses rotation automatically when `prefers-reduced-motion: reduce` is enabled; accompanied by the full categorized semantic HTML skill list so screen readers and keyboard users never lose information.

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

- **Client-side only (`localStorage`):** One single key (`portfolio_lang`) stores `"kk"`, `"ru"`, or `"en"` so language selection persists across page reloads. If `localStorage` is disabled or throws (e.g., strict private browsing), `app.js` degrades gracefully to in-memory state with default language `en`.
- **No cookies, no tracking, no backend DB:** The site sets zero HTTP/JS cookies, includes zero analytics SDKs, has no authentication (`has_auth: false`), and keeps contact form drafts solely in transient DOM memory.

## Design decisions and trade-offs

| # | Decision | Alternatives considered | Trade-offs & rationale |
| --- | --- | --- | --- |
| **DD-01** | **Pure static semantic HTML + CSS + vanilla JS in `src/`** | React + Vite SPA, Next.js static export, or Jekyll/Hugo | **Chosen:** Zero build tooling, zero npm vulnerability maintenance, fastest load time, and `src/` uploads 1-to-1 to InfinityFree `htdocs/`. **Trade-off:** Manual DOM wiring for i18n and the 3D icon cloud instead of component templating, which is acceptable and cleaner for an 8-section portfolio. |
| **DD-02** | **Single-page sectioned site with modular JS i18n dictionary (`src/js/i18n.js`)** | Three separate HTML trees (`/kk/`, `/ru/`, `/en/`) | **Chosen:** Instant in-place language switching without page reloads, zero drift in HTML structure or `data-testid`/`data-section` hooks across languages, and simpler maintenance. **Trade-off:** Requires JavaScript enabled for switching away from the default language; mitigated by shipping valid semantic default-language copy directly in `index.html`. |
| **DD-03** | **Client-side validated contact form + public HTTPS GitHub link** | Exposing personal email via `mailto:` or integrating a third-party SaaS form endpoint | **Chosen:** Protects personal email from spam harvesters, requires no third-party tracking/account secrets, and remains transparent about static hosting limitations by generating a validated copyable message draft alongside the GitHub link. **Trade-off:** Visitors cannot auto-deliver an email in one click; acceptable because GitHub is the primary public engineering channel. |
| **DD-04** | **Vanilla JS 2D-projected 3D Fibonacci-sphere Tech Icon Cloud (`<canvas>`) + static semantic skill list** | Heavy Three.js/WebGL bundle or React Magic UI component | **Chosen:** Delivers the tactile 3D icon-cloud visual polish in <150 lines of dependency-free JS while staying lightweight, respecting `prefers-reduced-motion`, and keeping all skills fully accessible to screen readers and mobile users via the accompanying structured list. **Trade-off:** Simpler shading than WebGL, which fits the restrained editorial aesthetic better anyway. |

## Reused components

All external assets and conceptual references planned for Stage 2 are logged in [LICENSES.md](../LICENSES.md):

1. **Simple Icons (`CC0-1.0`):** Technology vector icons loaded via HTTPS (`https://cdn.simpleicons.org`) for the 3D Tech Icon Cloud (with clean text-badge fallback if offline).
2. **Google Fonts — `Inter` & `JetBrains Mono` (`SIL OFL-1.1`):** Loaded via HTTPS (`https://fonts.googleapis.com`) with native system font fallbacks (`system-ui`, `ui-monospace`).
3. **Magic UI Icon Cloud (`MIT`, concept reference only):** Visual/interaction inspiration for the rotating 3D sphere of technology icons; implemented from scratch in vanilla JavaScript without importing React or third-party component packages.
