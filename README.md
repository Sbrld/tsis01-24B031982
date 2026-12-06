# TSIS #01 personal website

## Student

- **Full name:** Sabyrkhanov Aldair
- **Student ID:** 24B031982
- **Group:** Tue, 13 - 16
- **University:** Kazakh-British Technical University (KBTU)
- **Major:** Information Systems (3rd year)
- **Previous High School:** Lyceum No. 178, Almaty

## Links

- **Live site (HTTPS):** https://24b031982.freedev.app
- **Source repository (HTTPS):** https://github.com/Sbrld/tsis01-24B031982
- **GitHub profile (HTTPS):** https://github.com/Sbrld

## Scope

A public, static, multilingual personal portfolio website built for TSIS #01 (Software Engineering, KBTU) in **Kazakh (`kk`)**, **Russian (`ru`)**, and **English (`en`)**.

The site presents verified academic, technical, and extracurricular information across eight structured sections (`data-section`):

1. `intro` — short bio, software engineering & data science focus, skills overview, and an interactive 3D Tech Icon Cloud widget.
2. `education` — KBTU (Information Systems, 3rd year) and Lyceum No. 178, Almaty.
3. `subjects` — 8 completed university courses (Algorithms & Data Structures, OOP, Computer Architecture, Computer Networks, Database Systems, Web Development, Software Engineering, Cybersecurity Fundamentals).
4. `activities` — strength training, football, swimming, nFactorial Data Science Gold Certificate, and ongoing online coursework (Google Machine Learning Crash Course).
5. `projects` — 4 documented software & data projects (CareerLens, FindIt, Smart Campus Room Checker, Data Science Projects).
6. `plans` — near-term career and learning goals in Data Science, ML, and fullstack development.
7. `contact` — public GitHub link and client-side validated contact form (no personal phone number or home address).
8. `privacy` — plain-language disclosure explaining what public data is shown, what is intentionally omitted, how `localStorage` is used only for language preference, and how the contact form behaves locally.

**Architecture:** Pure static semantic HTML, CSS, and vanilla JavaScript with modular `kk`/`ru`/`en` translation files placed directly in `src/` so `src/` maps 1-to-1 to InfinityFree `htdocs` with no build step and no authentication (`has_auth: false`).

## How to run

Because `src/` contains pure static files with no compilation step, serve `src/` locally using any static HTTP server:

```powershell
# Option 1: Python 3 built-in server
python -m http.server 8000 --directory src
```

```powershell
# Option 2: Node.js serve (if Node.js is installed)
npx --yes serve src -l 8000
```

Then open `http://localhost:8000` in a modern desktop or mobile browser.

- **Responsive & automated check note:** Language buttons (`data-testid="lang-kk"`, `lang-ru`, `lang-en`) are always visible in the header across desktop and mobile. The mobile navigation toggle (`data-testid="menu"`) is displayed at viewports `< 960px` (including `375px` mobile), while viewports `>= 960px` display all eight section navigation links directly in the header bar.

**Deployment:** Upload the contents of `src/` directly into the `htdocs/` directory of the InfinityFree hosting account serving `https://24b031982.freedev.app`.

## Repository map

- `README.md` — Project overview, student details, public links, run instructions, and repository guide.
- `AGENTS.md` — Engineering rules, coding conventions, commands, and automated-check acceptance criteria.
- `LICENSES.md` — Third-party assets, fonts, icons, and design references with owners and licenses.
- `submission.json` — Structured submission metadata for automated grading checks.
- `docs/01_requirements.md` — Requirements baseline (audience, goals, scope, constraints, risks, exclusions, iterations).
- `docs/requirements.csv` — Traceable FR, NFR, US, and Given/When/Then AC backlog across iterations 1 and 2.
- `docs/02_content_privacy.md` — Multilingual content inventory, public/private/omitted classification, permissions, ethics & privacy risks, and contact method.
- `docs/03_design.md` — Architecture, sitemap/wireframe and UML references, navigation, i18n strategy, client-side storage, design trade-offs, and reused components.
- `docs/diagrams/` — Editable diagram sources (`sitemap.mmd`, `component.mmd`, `sequence.mmd`, `wireframes.md`).
- `docs/04_testing.md`, `docs/tests.csv`, `docs/05_ai_review.md`, `docs/06_deployment.md`, `docs/07_reflection.md`, `docs/08_checkpoints.md` — Verification, AI review, deployment, reflection, and checkpoint logs (populated in later stages).
- `docs/evidence/` — Verification screenshots and audit artifacts (populated in later stages).
- `src/` — Deployable static website source (`index.html`, `css/styles.css`, `js/boot.js`, `js/i18n.js`, `js/icon-cloud.js`, `js/app.js`; matches InfinityFree `htdocs/` 1-to-1).
- `ai/` — Logged AI collaboration exchanges.
- `submission/` — Submission helper files.

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.

> In submission.json, `group` must be exactly one of: `Tue, 13 - 16`, `Tue, 16 - 19`, `Thu, 14 - 17`.
