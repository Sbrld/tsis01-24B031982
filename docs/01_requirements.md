# Requirements baseline

## Target audience

1. **Software Engineering instructors and automated grading scripts (KBTU):** Evaluates completeness across TSIS #01 requirements, documentation traceability, privacy discipline, accessibility, responsiveness at `375px`, HTTPS compliance, and mandatory `data-testid` / `data-section` hooks.
2. **Recruiters and engineering managers (Kazakhstan & international):** Reviews Aldair's education, fullstack and ML/Data Science technical stack, hands-on projects (such as CareerLens and FindIt), and public GitHub profile for internships, junior engineering roles, or collaborative projects.
3. **Peers, mentors, and hackathon/project collaborators:** Checks Aldair's academic coursework, interests, and public contact path in Kazakh, Russian, or English.

## User goals

- **Discover technical focus rapidly:** Understand within 30 seconds that Sabyrkhanov Aldair is a 3rd-year KBTU Information Systems student working at the intersection of fullstack software engineering and data science / machine learning.
- **Read in a preferred language:** Switch effortlessly between Kazakh (`kk`), Russian (`ru`), and English (`en`) with consistent translation of every heading, description, navigation label, form message, and page title.
- **Inspect verified credentials and projects:** Review educational history, 8 completed KBTU subjects, extracurricular achievements, categorized skills (including an interactive 3D Tech Icon Cloud), and 4 real projects with transparent scope and methodology.
- **Browse cleanly on mobile and desktop:** Navigate all 8 sections comfortably on a `375px` mobile screen via a compact menu drawer without horizontal scrolling, as well as on desktop screens.
- **Contact responsibly and verify privacy:** Reach Aldair through his public GitHub profile or a locally validated contact form, and verify what personal information is published versus intentionally omitted.

## Scope

In scope for TSIS #01:

- A single-page, static, multilingual personal portfolio website in `src/` served over HTTPS at `https://24b031982.freedev.app` (InfinityFree `htdocs`).
- Eight semantic sections marked with `data-section`: `intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, and `privacy`.
- Language switcher controls (`data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`) that update `<html lang>` and localized strings from a modular `i18n` dictionary, plus `localStorage` persistence.
- Responsive navigation header with a mobile menu toggle (`data-testid="menu"`).
- Categorized technical skills plus a lightweight vanilla-JS interactive 3D Tech Icon Cloud widget inside the Skills/Intro area with accessible fallback and reduced-motion support.
- Client-side validated contact form paired with a public HTTPS GitHub link (`https://github.com/Sbrld`).
- Restrained editorial engineer visual styling: crisp typography, neutral high-contrast palette, zero generic purple-neon gradients, and zero decorative emoji filler.

## Constraints

- **Hosting platform:** InfinityFree free static hosting (`https://24b031982.freedev.app`), where files are uploaded directly to `htdocs/` with no Node/Python backend runtime and no authentication (`has_auth: false`).
- **Zero build-step architecture:** Pure static semantic HTML5, CSS, and vanilla JS in `src/` so the local `src/` directory mirrors `htdocs/` 1-to-1.
- **HTTPS-only rule:** All links, fonts, icons, and hosting endpoints must use `https://`.
- **Public repository & privacy:** The GitHub repository (`https://github.com/Sbrld/tsis01-24B031982`) is public; no secrets, tokens, grades, personal phone numbers, home addresses, or unverified claims may be committed.
- **Automated grading contract:** Mandatory `data-testid` (`lang-kk`, `lang-ru`, `lang-en`, `menu`), mandatory `data-section` values (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`), dynamic `<html lang>`, `<meta charset="utf-8">`, viewport meta tag, meaningful `<title>`, `alt` text on all images, and zero horizontal overflow at `375px`.
- **Browser compatibility:** Must function cleanly on current Chromium, Firefox, and Safari desktop/mobile browsers without proprietary plugins.

## Risks

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| Incomplete or inconsistent translations across `kk`, `ru`, and `en` (e.g., untranslated form errors or page title) | Medium | High | Store all text in a structured key-matched `src/js/i18n.js` dictionary and verify key parity across all three languages before release. |
| Horizontal overflow at `375px` caused by long project URLs, code tags, or the 3D Tech Icon Cloud | Medium | High | Constrain root containers with `box-sizing: border-box`, `max-width: 100%`, responsive typography, flex wrapping, and explicit responsive canvas sizing; test at `375px`. |
| External CDN asset failure or mixed-content block (fonts or Simple Icons SVGs) | Low | Medium | Use HTTPS-only endpoints, provide system font fallbacks (`system-ui`, `monospace`), and provide inline SVG or crisp text badge fallbacks if remote icons fail to load. |
| Misleading contact form UX (visitors assuming a static form sent an email) | Medium | Medium | Explicitly state in the Contact and Privacy sections that validation runs locally in the browser and provide a one-click copyable message draft plus direct GitHub link. |
| Overclaiming project metrics or exposing sensitive personal data | Low | High | Stick strictly to verified facts in `docs/02_content_privacy.md` (including CareerLens's ~31% salary disclosure note and FindIt's team attribution) and audit before deployment. |

## Exclusions

The following features are intentionally out of scope for TSIS #01:

- User accounts, authentication, login portals, or admin dashboards (`has_auth: false`).
- Server-side database, PHP/Node backend APIs, or server-side email delivery.
- Third-party tracking scripts, analytics cookies, advertising pixels, or embedded social feeds.
- Blog CMS, downloadable PDF resume containing private contact details, or interactive live ML model inference on the static host.
- Frontend framework bundlers (React/Vite/Next.js build pipelines) for this static portfolio site.

## Backlog and iterations

All requirements and acceptance criteria are tracked in [requirements.csv](requirements.csv) across two delivery iterations:

### Iteration 1 — Core Structure, Verified Content, and Multilingual MVP

**Goal:** Deliver a complete, responsive, accessible, HTTPS-safe static portfolio containing all 8 required sections and working `kk` / `ru` / `en` switching with zero horizontal overflow at `375px`.

- **Functional requirements:** `FR-01`, `FR-02`, `FR-03`, `FR-05`, `FR-06`, `FR-07`, `FR-10`
- **Non-functional requirements:** `NFR-01`, `NFR-02`, `NFR-04`, `NFR-05`, `NFR-07`
- **User stories & acceptance criteria:** `US-01` (`AC-01`), `US-02` (`AC-03`), `US-03` (`AC-04`), `US-04` (`AC-05`)
- **Exit check:** All 8 `data-section` blocks render verified facts in `kk`/`ru`/`en`; `lang-kk`/`lang-ru`/`lang-en` update `<html lang>`; `menu` toggles cleanly at `375px` with zero horizontal scroll; no private data or unencrypted HTTP links exist.

### Iteration 2 — Interactive Enhancements, Persistence, Contact Validation, and Editorial Polish

**Goal:** Add `localStorage` language persistence, the interactive 3D Tech Icon Cloud widget with reduced-motion fallback, the localized client-side contact form, editorial polish, and full verification prior to InfinityFree deployment.

- **Functional requirements:** `FR-04`, `FR-08`, `FR-09`
- **Non-functional requirements:** `NFR-03`, `NFR-06`
- **User stories & acceptance criteria:** `US-01` (`AC-02`), `US-05` (`AC-06`), `US-06` (`AC-07`, `AC-08`), `US-07` (`AC-09`)
- **Exit check:** Reload preserves selected language; 3D Tech Icon Cloud rotates smoothly with pointer input and respects `prefers-reduced-motion`; contact form rejects invalid input with localized errors and produces a copyable summary for valid input; full manual and automated checks pass on `https://24b031982.freedev.app`.
