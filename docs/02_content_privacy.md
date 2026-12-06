# Content, privacy and ethics

## Content inventory (kk, ru, en)

Every section below is published in **Kazakh (`kk`)**, **Russian (`ru`)**, and **English (`en`)** from a synchronized key-value dictionary in `src/js/i18n.js`. Proper names of institutions, technologies, and software projects remain consistent across all three languages while headings, descriptions, labels, and UI feedback are natively localized.

| Section (`data-section`) | Core verified facts included | `kk` / `ru` / `en` localization plan |
| --- | --- | --- |
| `intro` | **Sabyrkhanov Aldair** (3rd-year Information Systems student at KBTU). Bio: focused on the intersection of software development and data — building end-to-end web apps and ML models (data collection/cleaning, backend, API, UI). Seeking internships, a first engineering/ML role, or impactful projects in ML and fullstack development. Categorized skills: **Languages** (Python, TypeScript, JavaScript, HTML/CSS), **Backend** (FastAPI, Django, DRF, REST API, JWT), **Frontend** (React, Angular, Tailwind CSS, Vite), **Data/ML** (pandas, NumPy, scikit-learn, Jupyter, NLP, cross-validation), **Tools** (Git / GitHub, Docker, Vitest), plus an interactive 3D Tech Icon Cloud widget. | Full native localization of hero tagline, bio paragraphs, skill category titles, and interactive widget aria-labels in `kk`, `ru`, and `en`. |
| `education` | **Kazakh-British Technical University (KBTU)** — B.Sc. in Information Systems, 3rd year. **Lyceum No. 178, Almaty** — previous high school. | Localized degree status, institution descriptions, and timeline labels in `kk`, `ru`, and `en`. |
| `subjects` | 8 completed KBTU courses: (1) Algorithms and Data Structures (C++), (2) Object-Oriented Programming (Java), (3) Computer Architecture, (4) Computer Networks, (5) Database Systems (PostgreSQL), (6) Web Development (Angular, React, Django, Django REST Framework), (7) Software Engineering, (8) Cybersecurity Fundamentals (basic knowledge of Metasploit, Wireshark, and Sguil). | Localized course names and concise scope summaries while keeping technical tool/language names intact. |
| `activities` | Physical & team hobbies: gym / strength training, playing football with friends, swimming. Academic & self-study achievements: completed **nFactorial Data Science** course with a **Gold Certificate**; taking online courses in free time including **Google Machine Learning Crash Course** (explicitly marked *in progress*). | Localized category headings ("Athletics & Hobbies", "Courses & Achievements") and honest status badges ("Completed — Gold Certificate", "In progress"). |
| `projects` | 4 verified projects: (1) **CareerLens** — ML platform for IT career analytics in Kazakhstan (salary prediction & career report based on 1,176 real vacancies; compared 5 models via 5-fold CV: Ridge, Random Forest, Extra Trees, Gradient Boosting, baseline; NLP skill extraction; transparent methodology noting ~31% salary disclosure; Python, FastAPI, scikit-learn, React, Docker). (2) **FindIt** — team fullstack lost-and-found web app (post items with photos, search/filter, claim workflow, owner approve/reject & mark returned, JWT auth; Angular, Django, Django REST Framework). (3) **Smart Campus Room Checker** — campus room availability & booking validator (filter by capacity/equipment, blocks past bookings, >120 min, or overlaps; unit-tested; React, TypeScript, Vite, Tailwind CSS, Vitest). (4) **Data Science Projects** — real-dataset experiments covering credit scoring, statistical analysis & hypothesis testing (t-tests), and EDA (Python, Jupyter, pandas, scikit-learn). | Localized project summaries, role notes (individual vs. team), methodology transparency notes, and stack labels in `kk`, `ru`, and `en`. |
| `plans` | Near-term goals: grow deeper in Data Science and machine learning engineering, and gain practical production experience through internships and real-world fullstack/ML projects. | Localized structured roadmap items in `kk`, `ru`, and `en`. |
| `contact` | Public GitHub profile link (`https://github.com/Sbrld`) plus a client-side contact form (Name, Email, Message) with localized inline validation and copyable message summary. Explicit note that no personal phone number or home address is published. | Localized form labels, placeholders, validation errors, confirmation message, and GitHub call-to-action in `kk`, `ru`, and `en`. |
| `privacy` | Transparent notice stating: this is a static public portfolio with no authentication (`has_auth: false`), no analytics/tracking cookies, no server-side form submission, and only a single `localStorage` key (`lang`) storing the chosen display language (`kk`/`ru`/`en`). Lists what personal details are intentionally omitted. | Full plain-language privacy explanation in `kk`, `ru`, and `en`. |

## Public / private / omitted

| Data item | Category | Classification | Rationale |
| --- | --- | --- | --- |
| Full name (`Sabyrkhanov Aldair`) | Identity | **Public** | Required for portfolio authorship and course identification. |
| Student ID (`24B031982`) & lab group (`Tue, 13 - 16`) | Academic metadata | **Public (repo / submission metadata)** | Required by TSIS #01 repository naming, `README.md`, and `submission.json`; kept minimal on the public page itself. |
| University (`KBTU`), major (`Information Systems`, 3rd year), high school (`Lyceum No. 178, Almaty`) | Education | **Public** | Standard public portfolio background; city-level location only. |
| Completed course list (8 KBTU subjects) | Education | **Public** | Demonstrates coursework breadth without revealing private transcripts. |
| Skills, hobbies, nFactorial Gold Certificate, Google ML Crash Course (in progress) | Profile & achievements | **Public** | Verified, non-sensitive background relevant to internships and roles. |
| Project descriptions, tech stacks, CareerLens methodology note (~31% salary disclosure) | Portfolio work | **Public** | Demonstrates engineering competence and scientific honesty. |
| GitHub profile URL (`https://github.com/Sbrld`) | Contact | **Public** | Intentional public professional contact channel over HTTPS. |
| Course grades, GPA, academic transcript | Academic record | **Omitted** | Not needed on a public portfolio and avoids sharing private academic records. |
| Personal phone number, home street address, date of birth, national ID (IIN) | Sensitive PII | **Private / Omitted** | High oversharing and identity-theft risk on a public website/repository. |
| Personal email address | Direct PII | **Omitted** | Omitted to prevent spam scraping; replaced by GitHub profile and client-side contact form. |
| Teammates' names, photos, or contacts from the `FindIt` team project | Third-party PII | **Omitted** | Avoids publishing other individuals' personal data without documented written consent. |
| InfinityFree FTP/control-panel passwords, API keys, tokens, `.env` secrets | Credentials | **Private / Omitted** | Strict public-repository security rule; never committed to Git or client code. |

## Permissions

- **Self-authored content:** All biographical copy, project descriptions, diagrams, and website source code are authored by Sabyrkhanov Aldair for public publication in this repository and on `https://24b031982.freedev.app`.
- **Team project representation (`FindIt`):** Described accurately as a team fullstack project without claiming solo authorship and without publishing teammates' personal information or private repository credentials.
- **Educational & course mentions:** KBTU, Lyceum No. 178 (Almaty), nFactorial Data Science, and Google Machine Learning Crash Course are referenced strictly as factual biographical background. Official institutional trademarks/logos are not copied or used to imply endorsement.
- **Third-party open assets:** Planned technology icons (Simple Icons, `CC0-1.0`), web fonts (`Inter` and `JetBrains Mono`, `SIL OFL-1.1`), and the conceptual inspiration for the 3D Tech Icon Cloud (Magic UI Icon Cloud, `MIT`) are tracked in [LICENSES.md](../LICENSES.md) and loaded only over HTTPS (or implemented as clean original vanilla JS / inline SVG).

## Risk assessment: oversharing, copyright, false claims, bias, account security

| Risk area | Specific threat in this project | Concrete mitigation |
| --- | --- | --- |
| **Oversharing** | Accidentally publishing a personal phone number, home address, IIN, transcript grades, or personal email in `src/`, `docs/`, or Git history. | Apply the Public / Private / Omitted classification table strictly; exclude sensitive fields from all files; review `git diff` before every commit. |
| **Copyright & licensing** | Using proprietary stock photos, unlicensed icon packs, university logos, or copied template code without attribution. | Use only self-authored HTML/CSS/JS, `CC0-1.0` Simple Icons, and `OFL-1.1` Google Fonts; log every external resource in `LICENSES.md`; avoid copying commercial UI libraries or institutional logos. |
| **False claims & exaggeration** | Inflating skill levels (e.g., claiming senior cybersecurity mastery or completed status for an ongoing course), claiming solo credit for a team project, or hiding data limitations in CareerLens. | Explicitly state *basic knowledge* of Metasploit/Wireshark/Sguil, mark Google ML Crash Course as *in progress*, label `FindIt` as a *team* project, and transparently note CareerLens's `~31%` salary disclosure rate across `1,176` vacancies. |
| **Bias & quality issues in AI-assisted text** | Automated translation or LLM-drafted copy introducing unnatural Kazakh/Russian phrasing, inflated buzzwords, gendered/cultural assumptions, or invented facts. | Restrict all copy strictly to the verified fact list; manually review and edit `kk`, `ru`, and `en` strings for factual accuracy, neutral professional tone, and linguistic naturalness; eliminate generic hype language. |
| **Account & hosting security** | Committing InfinityFree FTP credentials, tokens, or unencrypted HTTP links to the public GitHub repository; exposing mixed-content assets or XSS sinks in the contact form. | Keep `has_auth: false`; never store credentials in repository files; enforce `https://` across all URLs/assets; render user-typed contact form values exclusively with `textContent` (never `innerHTML`) to prevent DOM XSS. |

## Contact method

To balance professional reachability with strong privacy hygiene:

1. **Primary public channel:** Direct HTTPS link to GitHub (`https://github.com/Sbrld`), where recruiters, instructors, and collaborators can review public repositories and reach out through GitHub.
2. **Client-side validated contact form:** Located in `data-section="contact"`, accepting Name, Email, and Message with localized client-side validation (`kk`/`ru`/`en`).
   - **No backend storage or hidden transmission:** Because the site is purely static (`has_auth: false`), submitting a valid form does not silently pretend to send an email. Instead, it validates the fields locally, displays a clear localized confirmation explaining that the form runs client-side, formats a clean copyable message draft (using `textContent` / Clipboard API), and directs the visitor to connect via `https://github.com/Sbrld`.
   - **Zero private contact exposure:** Personal phone numbers and home addresses are never requested from the author or published in page markup.
