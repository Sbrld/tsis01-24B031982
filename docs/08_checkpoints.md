# Supervision checkpoints

> **Integrity note:** All milestone deliverables below were completed and self-verified by the student on **2026-12-06** with full Git commit and artifact traceability. Formal in-person instructor supervision sign-offs were not conducted separately for these checkpoints.

## 01 Requirements

- **Date completed:** `2026-12-06` (`07ae00f`)
- **Deliverables verified:** `README.md`, `AGENTS.md`, `docs/01_requirements.md`, `docs/requirements.csv` (`10` FR, `7` NFR, `7` US, `9` AC), `docs/02_content_privacy.md`, `LICENSES.md`, and `ai/exchange-01.md`.
- **Status:** Completed and verified against verified student facts and privacy rules (no formal in-person teacher sign-off recorded).

## 02 Design

- **Date completed:** `2026-12-06` (`07ae00f`, updated in `82d45e1`)
- **Deliverables verified:** `docs/03_design.md`, editable UML/Mermaid sources (`docs/diagrams/use_case.mmd`, `docs/diagrams/architecture.mmd`, `docs/diagrams/sequence_i18n_contact.mmd`), and `docs/diagrams/wireframes.md` covering desktop (`>= 1024px`) and mobile (`375px`) layouts.
- **Status:** Completed and synced with the final Dark Lab / Paper Light Bento design, interactive Skill Map, CareerLens ML Pipeline SVG, and CLI Mini-Terminal (no formal in-person teacher sign-off recorded).

## 03 Prototype

- **Date completed:** `2026-12-06` (`9b6ce5d`, refactored in `82d45e1`)
- **Deliverables verified:** Initial static trilingual prototype (`src/*`, `docs/evidence/initial_prompt.txt`, `docs/evidence/first_output.png`, `ai/exchange-02.md`) followed by visual & architectural refactoring (`ai/exchange-05.md`) preserving all 8 `data-section` blocks and all 4 `data-testid` hooks with zero build step.
- **Status:** Completed and verified across `en`, `ru`, and `kk` (no formal in-person teacher sign-off recorded).

## 04 Quality

- **Date completed:** `2026-12-06` (`82d45e1`, `96b4dee`, `05782d2`, `6be39b8`)
- **Deliverables verified:** Independent Claude Code Senior FE/UX review (`ai/exchange-06.md`, `docs/05_ai_review.md` with 23 Accepted, 1 Corrected, 3 Rejected findings), debugging & authenticity pass (`ai/exchange-04.md`), automated Node.js & hosted testing (`ai/exchange-03.md`, `docs/04_testing.md`, `docs/tests.csv` with 15 tests covering `AC-01`..`AC-09`), Cyrillic spelling fix (`05782d2`), and inline SVG favicon CSP fix (`6be39b8`).
- **Status:** Completed with `0` console errors, `0` unencrypted HTTP links, `0` placeholders, and `239/239` i18n key parity (no formal in-person teacher sign-off recorded).

## 05 Launch

- **Date completed:** `2026-12-06`
- **Deliverables verified:** Live HTTPS deployment on InfinityFree (`https://24b031982.freedev.app`, `TLSv1.3`), 10 live verification screenshots in `docs/evidence/`, `docs/06_deployment.md`, `docs/07_reflection.md`, `submission.json`, `submission/02_Source.txt`, and `submission/04_Demo.txt` targeting release tag `v1.0`.
- **Status:** Deployed and verified live on desktop and `375px` mobile across `kk`, `ru`, and `en` (no formal in-person teacher sign-off recorded).
