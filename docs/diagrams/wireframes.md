# Low-fidelity wireframes

These wireframes define the structural layout for desktop (`>= 1024px`) and mobile (`375px`) viewports prior to Stage 2 implementation. Visual style follows a restrained editorial engineer aesthetic: high-contrast neutral surface, crisp sans + monospace typography, hairline borders, zero generic purple-neon gradients, and zero decorative emoji filler.

## Desktop wireframe (`>= 1024px`, max content width `960px` centered)

```text
+----------------------------------------------------------------------------------+
| [HEADER - sticky, 1px bottom border]                                             |
| Sabyrkhanov Aldair   | Intro Education Subjects Activities Projects Plans Contact|
|                      | Privacy                      [KK] [RU] [EN]               |
+----------------------------------------------------------------------------------+
|                                                                                  |
| [SECTION 1: data-section="intro"]                                                |
| 01 / INTRO                                                                       |
| +-------------------------------------------+  +-------------------------------+ |
| | Sabyrkhanov Aldair                        |  |                               | |
| | KBTU - Information Systems (3rd year)     |  |     Interactive 3D Tech       | |
| |                                           |  |        Icon Cloud             | |
| | Short editorial bio on software eng +     |  |   (Vanilla JS Canvas / SVG    | |
| | data science, end-to-end apps & ML,       |  |    Fibonacci sphere; pauses   | |
| | seeking internships / first role.         |  |    on prefers-reduced-motion) | |
| |                                           |  |                               | |
| | [ View Projects ]   [ GitHub -> ]         |  +-------------------------------+ |
| +-------------------------------------------+                                    |
|                                                                                  |
| Categorized Skills (accessible semantic list paired with the 3D Cloud):          |
| Languages: Python, TypeScript, JavaScript, HTML/CSS                              |
| Backend:   FastAPI, Django, DRF, REST API, JWT                                   |
| Frontend:  React, Angular, Tailwind CSS, Vite                                    |
| Data/ML:   pandas, NumPy, scikit-learn, Jupyter, NLP, cross-validation           |
| Tools:     Git / GitHub, Docker, Vitest                                          |
|----------------------------------------------------------------------------------|
|                                                                                  |
| [SECTION 2: data-section="education"]                                            |
| 02 / EDUCATION                                                                   |
| +----------------------------------------+  +----------------------------------+ |
| | KBTU (Almaty)                          |  | Lyceum No. 178, Almaty           | |
| | Information Systems - 3rd year         |  | Previous High School             | |
| +----------------------------------------+  +----------------------------------+ |
|----------------------------------------------------------------------------------|
|                                                                                  |
| [SECTION 3: data-section="subjects"]                                             |
| 03 / COMPLETED SUBJECTS (2-column compact editorial grid)                        |
| +------------------------------------+  +--------------------------------------+ |
| | 1. Algorithms & Data Structures    |  | 5. Database Systems (PostgreSQL)     | |
| |    (C++)                           |  | 6. Web Development (Angular, React,  | |
| | 2. Object-Oriented Programming     |  |    Django, DRF)                      | |
| |    (Java)                          |  | 7. Software Engineering              | |
| | 3. Computer Architecture           |  | 8. Cybersecurity Fundamentals        | |
| | 4. Computer Networks               |  |    (basic Metasploit/Wireshark/Sguil)| |
| +------------------------------------+  +--------------------------------------+ |
|----------------------------------------------------------------------------------|
|                                                                                  |
| [SECTION 4: data-section="activities"]                                           |
| 04 / ACTIVITIES & ACHIEVEMENTS (2-column split)                                  |
| +------------------------------------+  +--------------------------------------+ |
| | Courses & Certificates             |  | Sports & Extracurriculars            | |
| | - nFactorial Data Science          |  | - Gym / strength training            | |
| |   [Gold Certificate]               |  | - Playing football with friends      | |
| | - Google ML Crash Course           |  | - Swimming                           | |
| |   [In Progress]                    |  |                                      | |
| +------------------------------------+  +--------------------------------------+ |
|----------------------------------------------------------------------------------|
|                                                                                  |
| [SECTION 5: data-section="projects"]                                             |
| 05 / PROJECTS (2x2 structured card grid with hairline borders & mono stack tags) |
| +------------------------------------+  +--------------------------------------+ |
| | CareerLens                         |  | FindIt (Team Project)                | |
| | IT career analytics (KZ): 1,176    |  | Fullstack lost-and-found app: photos,| |
| | real vacancies, 5-fold CV across   |  | search/filter, claim approval flow,  | |
| | 5 models, NLP skills, ~31% salary  |  | JWT auth.                            | |
| | disclosure note.                   |  | [Angular] [Django] [DRF]             | |
| | [Python][FastAPI][sklearn][React]  |  |                                      | |
| +------------------------------------+  +--------------------------------------+ |
| +------------------------------------+  +--------------------------------------+ |
| | Smart Campus Room Checker          |  | Data Science Projects                | |
| | Room filter & booking validator    |  | Real datasets: credit scoring,       | |
| | (past/overlap/>120m), unit-tested. |  | hypothesis testing (t-tests), EDA.   | |
| | [React][TS][Vite][Tailwind][Vitest]|  | [Python][Jupyter][pandas][sklearn]   | |
| +------------------------------------+  +--------------------------------------+ |
|----------------------------------------------------------------------------------|
|                                                                                  |
| [SECTION 6: data-section="plans"]                                                |
| 06 / FUTURE PLANS                                                                |
| - Deepen Data Science & ML engineering capabilities                              |
| - Gain practical experience through internships & real-world projects            |
|----------------------------------------------------------------------------------|
|                                                                                  |
| [SECTION 7: data-section="contact"]                                              |
| 07 / CONTACT (2-column: Public Channel left, Client-Side Form right)             |
| +-----------------------------+  +---------------------------------------------+ |
| | Public Channel              |  | Contact Form (client-side validation)       | |
| | GitHub: github.com/Sbrld    |  | Name    [_______________________________]   | |
| |                             |  | Email   [_______________________________]   | |
| | Note: No personal phone or  |  | Message [_______________________________]   | |
| | home address published.     |  |         [_______________________________]   | |
| |                             |  | [ Validate & Prepare Message ]              | |
| +-----------------------------+  | Inline localized errors / copyable summary  | |
|                                  +---------------------------------------------+ |
|----------------------------------------------------------------------------------|
|                                                                                  |
| [SECTION 8: data-section="privacy"]                                              |
| 08 / PRIVACY NOTICE                                                              |
| Plain-language summary: public info only; omitted PII (phone, address, grades);  |
| localStorage stores only language preference (kk/ru/en); zero tracking cookies;  |
| static form validates locally without backend storage.                           |
+----------------------------------------------------------------------------------+
| [FOOTER] Sabyrkhanov Aldair | GitHub Repo (HTTPS) | Back to top                  |
+----------------------------------------------------------------------------------+
```

## Mobile wireframe (`375px` width — single column, zero horizontal scroll)

```text
+-----------------------------------+  <- 375px viewport width
| Sabyrkhanov A.  [KK][RU][EN] [=]  |  <- data-testid="lang-kk/ru/en" + "menu"
+-----------------------------------+
| [Collapsible Drawer when open]    |
|  - Intro                          |
|  - Education                      |
|  - Subjects                       |
|  - Activities                     |
|  - Projects                       |
|  - Plans                          |
|  - Contact                        |
|  - Privacy                        |
+-----------------------------------+
| 01 / INTRO                        |
| Sabyrkhanov Aldair                |
| KBTU - Information Systems (3 yr) |
| Concise bio paragraph wraps       |
| cleanly within 343px inner width. |
| [ View Projects ] [ GitHub -> ]   |
|                                   |
| +-------------------------------+ |
| | 3D Tech Icon Cloud (280x280)  | |  <- Centered, max-width: 100%,
| | touch-action allows scrolling | |     never exceeds 375px viewport
| +-------------------------------+ |
|                                   |
| Skills (stacked categories,       |
| flex-wrap badges):                |
| Languages: [Python] [TS] [JS]...  |
| Backend:   [FastAPI] [Django]...  |
| Frontend:  [React] [Angular]...   |
| Data/ML:   [pandas] [NumPy]...    |
| Tools:     [Git/GitHub][Docker].. |
+-----------------------------------+
| 02 / EDUCATION                    |
| [KBTU card - full width]          |
| [Lyceum No. 178 card - full width]|
+-----------------------------------+
| 03 / COMPLETED SUBJECTS           |
| 1-column stacked list (1..8)      |
+-----------------------------------+
| 04 / ACTIVITIES & ACHIEVEMENTS    |
| [Courses & Certificates block]    |
| [Sports & Hobbies block]          |
+-----------------------------------+
| 05 / PROJECTS                     |
| [CareerLens card - full width]    |
| [FindIt card - full width]        |
| [Smart Campus card - full width]  |
| [DS Projects card - full width]   |
+-----------------------------------+
| 06 / FUTURE PLANS                 |
| Stacked concise bullet list       |
+-----------------------------------+
| 07 / CONTACT                      |
| GitHub link (github.com/Sbrld)    |
| Full-width stacked form inputs:   |
|  Name    [_____________________]  |
|  Email   [_____________________]  |
|  Message [_____________________]  |
|  [ Validate & Prepare Message ]   |
+-----------------------------------+
| 08 / PRIVACY NOTICE               |
| Stacked concise disclosures       |
+-----------------------------------+
| [FOOTER]                          |
| Sabyrkhanov Aldair | Repo | Top   |
+-----------------------------------+
```

## Key layout constraints verified by wireframes

1. **Zero horizontal scrolling at `375px`:** Every container uses `box-sizing: border-box` and `max-width: 100%`; skill/stack badges wrap with `flex-wrap: wrap`; the 3D Tech Icon Cloud scales down to fit `min(300px, 100%)`.
2. **Always-accessible language switcher:** `lang-kk`, `lang-ru`, and `lang-en` stay directly visible in the top bar on both desktop and mobile without requiring an extra menu click.
3. **Clear `data-section` boundaries:** All eight sections (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`) are top-level `<section>` landmarks inside `<main>` with consistent `scroll-margin-top` so sticky-header anchor jumps never clip section headings.
