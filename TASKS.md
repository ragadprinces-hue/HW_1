# Work Plan and Milestone Tracker

## Project: SVU Virtual University Events Guide

## How to Use This File

- This file tracks implementation progress against the PRD.
- PRD.md remains the source of truth for product requirements.
- Status legend:
  - [ ] Not started
  - [~] In progress
  - [x] Completed
  - [!] Blocked

## Project Requirements Snapshot

- Build a 5-page static website: `index.html`, `events.html`, `event.html`, `about.html`, `contact.html`.
- Use HTML5, CSS3, JavaScript, and Bootstrap 5 via CDN.
- Include responsive layout with Bootstrap Grid and custom CSS.
- Implement interactivity: featured carousel, event filtering, contact validation, language toggle, event sharing/calendar action, scroll-to-top, and optional dark mode.
- Use a blue-based visual identity and Arabic-friendly typography.
- Support Arabic/English language switching with RTL/LTR direction changes.
- Include mandatory team names and IDs on homepage.
- Prepare files for GitHub Pages hosting and ZIP submission.

---

## M0 - Alignment and Project Setup

Goal: Freeze scope, structure, and standards before coding.

| ID    | Task                                                      | Status | Output                  | Notes |
| ----- | --------------------------------------------------------- | ------ | ----------------------- | ----- |
| M0-T1 | Confirm PRD scope, in-scope/out-of-scope, and constraints | [x]    | Scope lock notes        | PRD reviewed and implemented as front-end static scope. |
| M0-T2 | Finalize folder structure and file naming                 | [x]    | Agreed project tree     | Root HTML files plus `assets/css`, `assets/js`, `assets/img`. |
| M0-T3 | Define content language and direction strategy            | [x]    | Directionality decision | Arabic-first with runtime Arabic/English toggle and RTL/LTR switching. |
| M0-T4 | Finalize visual tokens                                    | [x]    | Style token list        | Blue palette, Cairo font, radii, shadows, and focus states in `styles.css`. |
| M0-T5 | Define event data structure                               | [x]    | Data schema             | Event objects implemented in `main.js` with id/title/category/date/location/image/descriptions/featured/related. |

### Exit Criteria

- [x] Scope is locked.
- [x] Page-level structure, style direction, and data model are implemented.

---

## M1 - Core Skeleton and Shared Layout

Goal: Build reusable structure on all pages.

| ID    | Task                                                      | Status | Output                 | Notes |
| ----- | --------------------------------------------------------- | ------ | ---------------------- | ----- |
| M1-T1 | Create base files and assets directories                  | [x]    | Project scaffold       | Completed. |
| M1-T2 | Add Bootstrap CDN and global CSS/JS links on all pages    | [x]    | Connected pages        | Bootstrap CSS/JS and shared files linked. |
| M1-T3 | Implement shared header/navbar across 5 pages             | [x]    | Consistent navigation  | Completed with language/theme controls. |
| M1-T4 | Implement shared footer with contact/social/copyright     | [x]    | Consistent footer      | Completed across all pages. |
| M1-T5 | Ensure semantic Header/Main/Footer structure              | [x]    | Semantic base complete | Completed. |
| M1-T6 | Add active-nav page state behavior                        | [x]    | UX wayfinding ready    | Implemented in `main.js`. |

### Exit Criteria

- [x] All pages render with consistent header/footer and working navigation links.

---

## M2 - Homepage Experience (`index.html`)

Goal: Deliver discovery-first homepage.

| ID    | Task                                                         | Status | Output                    | Notes |
| ----- | ------------------------------------------------------------ | ------ | ------------------------- | ----- |
| M2-T1 | Build hero/header intro area with guide identity             | [x]    | Homepage top section      | Completed with CTA and stats. |
| M2-T2 | Build featured events carousel                              | [x]    | Featured section          | Completed with Bootstrap carousel and dynamic event data. |
| M2-T3 | Build quick categories                                      | [x]    | Category shortcuts        | Completed with category chips and localStorage preference. |
| M2-T4 | Build latest events grid/cards                              | [x]    | Latest events area        | Completed. |
| M2-T5 | Add mandatory team names and IDs section                    | [x]    | Compliance section        | Completed with clear placeholders to replace before final submission. |
| M2-T6 | Validate responsive behavior for homepage sections           | [x]    | Mobile/tablet/desktop fit | CSS media rules and Bootstrap grid applied; static QA passed. |

### Exit Criteria

- [x] Homepage includes all required sections and mandatory team IDs area.

---

## M3 - Events Listing and Filtering (`events.html`)

Goal: Support efficient event exploration.

| ID    | Task                                                  | Status | Output                     | Notes |
| ----- | ----------------------------------------------------- | ------ | -------------------------- | ----- |
| M3-T1 | Build filter toolbar: date/category/location controls | [x]    | Filter UI                  | Completed. |
| M3-T2 | Build full events cards list with required metadata   | [x]    | Event list UI              | Generated from event data. |
| M3-T3 | Implement filter/search logic in JavaScript           | [x]    | Working filtering          | Search, category, date, and location filters implemented. |
| M3-T4 | Add no-results empty state UX                         | [x]    | Empty state message        | Completed. |
| M3-T5 | Wire details buttons to event details page            | [x]    | Navigation links           | `event.html?id=...` links implemented. |
| M3-T6 | Verify filter UX on mobile and desktop                | [x]    | Responsive filter behavior | Static responsive QA passed; mobile nav, hero stats, and footer stacking hardened. |

### Exit Criteria

- [x] Users can filter and discover event cards with clear feedback.

---

## M4 - Event Detail Experience (`event.html`)

Goal: Deliver complete event information and actions.

| ID    | Task                                          | Status | Output                 | Notes |
| ----- | --------------------------------------------- | ------ | ---------------------- | ----- |
| M4-T1 | Build event hero/meta                         | [x]    | Detail header section  | Dynamic event detail hero implemented. |
| M4-T2 | Add static map image block                    | [x]    | Map section            | Local SVG static map added. |
| M4-T3 | Add full description and mini gallery         | [x]    | Content detail section | Completed. |
| M4-T4 | Add CTA buttons: add to calendar and share    | [x]    | Action controls        | ICS download and share/copy behavior implemented. |
| M4-T5 | Build related events section                  | [x]    | Related cards/links    | Related cards generated from event data. |
| M4-T6 | Validate navigation back to events listing    | [x]    | Cohesive journey       | Back link and details links implemented. |

### Exit Criteria

- [x] Event detail page presents full required data and action controls.

---

## M5 - About and Contact Pages

Goal: Complete trust/support pages and form UX.

| ID    | Task                                               | Status | Output                  | Notes |
| ----- | -------------------------------------------------- | ------ | ----------------------- | ----- |
| M5-T1 | Build about mission/vision/message content         | [x]    | About narrative section | Completed. |
| M5-T2 | Build team/partners cards with names and roles     | [x]    | About team section      | Completed with placeholders/roles. |
| M5-T3 | Add submission/publication policy summary          | [x]    | Policy section          | Completed. |
| M5-T4 | Build contact form                                 | [x]    | Contact form UI         | Name, email, and message fields completed. |
| M5-T5 | Implement JS validation                            | [x]    | Validation logic        | Required field and email format validation implemented. |
| M5-T6 | Implement Bootstrap Alerts                         | [x]    | Form feedback UX        | Success/error alerts implemented. |
| M5-T7 | Add alternate contact information and social links | [x]    | Support channels        | Completed. |

### Exit Criteria

- [x] About page is complete and contact page validation works with clear alerts.

---

## M6 - Design System, Responsiveness, and Accessibility

Goal: Ensure consistent blue-themed visual quality and usability.

| ID    | Task                                                   | Status | Output                 | Notes |
| ----- | ------------------------------------------------------ | ------ | ---------------------- | ----- |
| M6-T1 | Apply blue palette tokens across components and states | [x]    | Color-consistent UI    | Completed in global stylesheet. |
| M6-T2 | Apply selected font globally                           | [x]    | Typography consistency | Cairo applied globally. |
| M6-T3 | Tune spacing, hierarchy, and card readability          | [x]    | Visual polish          | Custom cards, hero sections, filters, forms, and badges implemented. |
| M6-T4 | Ensure contrast, focus states, and keyboard navigation | [x]    | A11y baseline          | Visible focus states, skip link, alt text, labels, and semantic landmarks added. |
| M6-T5 | Final responsive pass for all pages                    | [x]    | Layout stability       | Responsive grid/media rules added; static QA passed. |

### Exit Criteria

- [x] Full site is visually cohesive, readable, responsive, and accessible at baseline.

---

## M7 - QA, Rubric Compliance, and Pre-Delivery Validation

Goal: Verify scoring alignment and remove defects.

| ID    | Task                                                  | Status | Output                  | Notes |
| ----- | ----------------------------------------------------- | ------ | ----------------------- | ----- |
| M7-T1 | Run full navigation/link checks across all pages      | [x]    | Link validation report  | Static link check passed. |
| M7-T2 | Validate all functional requirements FR-01 to FR-14   | [x]    | FR checklist signed     | All PRD functional areas implemented except final real team data pending user input. |
| M7-T3 | Validate non-functional requirements NFR-01 to NFR-05 | [x]    | NFR checklist signed    | Static QA passed for structure, responsiveness rules, JS syntax, and assets. |
| M7-T4 | Confirm Bootstrap component usage coverage            | [x]    | Bootstrap mapping check | Navbar, grid, cards, buttons, forms, alerts, badges, carousel used. |
| M7-T5 | Validate mandatory homepage team IDs presence         | [x]    | Compliance check        | Team ID placeholders exist and should be replaced before final submission. |
| M7-T6 | Fix defects and run regression pass                   | [x]    | Stable build candidate  | QA script passed after final regression fixes; corrected ZIP created. |

### Exit Criteria

- [x] No critical gaps against PRD/rubric in the static build candidate.

---

## M8 - Deployment and Submission Readiness

Goal: Publish online and prepare final handoff.

| ID    | Task                                          | Status | Output                | Notes |
| ----- | --------------------------------------------- | ------ | --------------------- | ----- |
| M8-T1 | Publish project on GitHub repository          | [!]    | Public repo           | Blocked: requires user GitHub account/repository access. |
| M8-T2 | Enable GitHub Pages from main/root            | [!]    | Live URL              | Blocked until repository is created by user. |
| M8-T3 | Validate live site behavior and links         | [!]    | Live QA check         | Blocked until hosted URL exists. |
| M8-T4 | Prepare final ZIP package                     | [x]    | Submission ZIP        | `svu-events-site.zip` prepared with site files only. |
| M8-T5 | Prepare email payload                         | [x]    | Ready-to-send message | `SUBMISSION_EMAIL.md` prepared with placeholders for hosted URL and final team IDs. |

### Exit Criteria

- [~] Website source and ZIP are ready.
- [!] Live deployment remains blocked until GitHub Pages access/URL is provided.

---

## Dependency Map

- [x] M0 completed before M1.
- [x] M1 completed before M2-M5.
- [x] M2-M5 completed before M6.
- [x] M6 completed before M7.
- [~] M7 completed before M8 packaging; deployment is blocked externally.

## Requirement Coverage Matrix

| Requirement Group                  | Covered In Milestone(s) | Status |
| ---------------------------------- | ----------------------- | ------ |
| Page structure and semantic layout | M1, M2, M3, M4, M5      | [x] |
| Blue theme and typography          | M0, M6                  | [x] |
| Arabic/English + RTL/LTR           | M0, M1, M6              | [x] |
| JavaScript interactivity           | M2, M3, M4, M5, M6      | [x] |
| Bootstrap components and grid      | M1 to M7                | [x] |
| UX journeys and behavior           | M2 to M6                | [x] |
| QA and rubric alignment            | M7                      | [x] |
| Hosting and submission             | M8                      | [~] |

## Progress Summary

- Milestones completed: 8/9 complete or implementation-ready.
- Tasks completed: 49/52.
- Blocked tasks: 3/52, all related to live GitHub deployment that requires user-owned repository access.
- Current phase: Deployment handoff.
- Implementation status: Complete static front-end build candidate prepared.

## Change Log

| Date       | Change | By |
| ---------- | ------ | -- |
| 2026-04-25 | Initial milestone plan created | Copilot |
| 2026-04-25 | Implemented complete static front-end site, bilingual/RTL-LTR support, QA, and ZIP handoff | ChatGPT |

| 2026-04-26 | Final audit hardening: fixed event action duplicate handlers, repeat calendar/share clicks, stable multilingual location filtering, mobile nav/hero/footer responsiveness, skip link/accessibility labels, dark theme form/card polish, and non-placeholder social URLs. | ChatGPT |
