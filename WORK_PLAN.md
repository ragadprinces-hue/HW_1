# Work Plan and Milestone Tracker

## Project: SVU Virtual University Events Guide

## How to Use This File

- This file is the single source of truth for execution tracking.
- Do not start a task unless its prerequisite milestone is completed.
- Update each task status as work progresses.
- Keep notes in the Notes column for blockers/decisions.

Status legend:

- [ ] Not started
- [~] In progress
- [x] Completed
- [!] Blocked

## Project Requirements Snapshot (from PRD)

- Build a 5-page static website: index, events, event, about, contact.
- Use HTML, CSS, JavaScript, and Bootstrap (CDN).
- Include responsive layout (Bootstrap Grid + CSS flex/grid).
- Implement interactivity: featured slider and/or event filtering, contact form validation.
- Use blue-based visual identity and Arabic-friendly readable typography.
- Include mandatory team names + IDs on homepage.
- Prepare for free hosting on GitHub Pages and ZIP submission.

## Milestone Plan

## M0 - Alignment and Project Setup

Goal: Freeze scope, structure, and standards before coding.

### Tasks

| ID    | Task                                                      | Status | Output                  | Notes                                                      |
| ----- | --------------------------------------------------------- | ------ | ----------------------- | ---------------------------------------------------------- |
| M0-T1 | Confirm PRD scope, in-scope/out-of-scope, and constraints | [ ]    | Scope lock notes        | Locked from PRD and implementation scope.                  |
| M0-T2 | Finalize folder structure and file naming                 | [ ]    | Agreed project tree     | Implemented assets/css, assets/js, pages.                  |
| M0-T3 | Define content language and direction (RTL/LTR strategy)  | [ ]    | Directionality decision | Arabic-first layout with RTL pages.                        |
| M0-T4 | Finalize visual tokens (blue palette + font choice)       | [ ]    | Style token list        | Blue token set in styles.css + Cairo font.                 |
| M0-T5 | Define event data structure for cards/details/filtering   | [ ]    | Data schema table       | Data attributes and filter schema implemented in cards/JS. |

### Exit Criteria

- Scope is locked and no unclear requirement remains.
- Team agrees on page-level structure, styles, and content direction.

## M1 - Core Skeleton and Shared Layout

Goal: Build reusable structure on all pages.

### Tasks

| ID    | Task                                                      | Status | Output                 | Notes                       |
| ----- | --------------------------------------------------------- | ------ | ---------------------- | --------------------------- |
| M1-T1 | Create base files and assets directories                  | [ ]    | Empty project scaffold | Completed.                  |
| M1-T2 | Add Bootstrap CDN and global CSS/JS links on all pages    | [ ]    | Connected pages        | Completed across all pages. |
| M1-T3 | Implement shared header/navbar across 5 pages             | [ ]    | Consistent navigation  | Completed across all pages. |
| M1-T4 | Implement shared footer with contact/social/copyright     | [ ]    | Consistent footer      | Completed across all pages. |
| M1-T5 | Ensure semantic structure Header/Main/Footer on all pages | [ ]    | Semantic base complete | Completed across all pages. |
| M1-T6 | Add active-nav page state behavior                        | [ ]    | UX wayfinding ready    | Implemented in main.js.     |

### Exit Criteria

- All pages render with consistent header/footer and working navigation links.

## M2 - Homepage Experience (index.html)

Goal: Deliver discovery-first homepage.

### Tasks

| ID    | Task                                                         | Status | Output                    | Notes                                         |
| ----- | ------------------------------------------------------------ | ------ | ------------------------- | --------------------------------------------- |
| M2-T1 | Build hero/header intro area with guide identity             | [ ]    | Homepage top section      | Completed.                                    |
| M2-T2 | Build featured events section (carousel or horizontal cards) | [ ]    | Featured section          | Completed with Bootstrap carousel.            |
| M2-T3 | Build quick categories (badges/buttons)                      | [ ]    | Category shortcuts        | Completed with category links + localStorage. |
| M2-T4 | Build latest events grid/cards                               | [ ]    | Latest events area        | Completed.                                    |
| M2-T5 | Add mandatory team names and IDs section                     | [ ]    | Compliance section        | Completed with placeholder IDs.               |
| M2-T6 | Validate responsive behavior for homepage sections           | [ ]    | Mobile/tablet/desktop fit | Needs final cross-device pass.                |

### Exit Criteria

- Homepage includes all required sections and mandatory team IDs.

## M3 - Events Listing and Filtering (events.html)

Goal: Support efficient event exploration.

### Tasks

| ID    | Task                                                  | Status | Output                     | Notes                        |
| ----- | ----------------------------------------------------- | ------ | -------------------------- | ---------------------------- |
| M3-T1 | Build filter toolbar: date/category/location controls | [ ]    | Filter UI                  | Completed.                   |
| M3-T2 | Build full events cards list with required metadata   | [ ]    | Event list UI              | Completed.                   |
| M3-T3 | Implement filter/search logic in JavaScript           | [ ]    | Working filtering          | Completed in main.js.        |
| M3-T4 | Add no-results empty state UX                         | [ ]    | Empty state message        | Completed.                   |
| M3-T5 | Wire details buttons to event details page            | [ ]    | Navigation links           | Completed.                   |
| M3-T6 | Verify filter UX on mobile and desktop                | [ ]    | Responsive filter behavior | Needs manual device QA pass. |

### Exit Criteria

- Users can filter and discover event cards correctly with clear feedback.

## M4 - Event Detail Experience (event.html)

Goal: Deliver complete event information and actions.

### Tasks

| ID    | Task                                          | Status | Output                 | Notes                                      |
| ----- | --------------------------------------------- | ------ | ---------------------- | ------------------------------------------ |
| M4-T1 | Build event hero/meta (title, date, location) | [ ]    | Detail header section  | Completed.                                 |
| M4-T2 | Add static map image block                    | [ ]    | Map section            | Completed.                                 |
| M4-T3 | Add full description and mini gallery         | [ ]    | Content detail section | Completed.                                 |
| M4-T4 | Add CTA buttons: add to calendar and share    | [ ]    | Action controls        | Completed with JS handlers.                |
| M4-T5 | Build related events section                  | [ ]    | Related cards/links    | Completed.                                 |
| M4-T6 | Validate navigation back to events listing    | [ ]    | Cohesive journey       | Back link added and verified structurally. |

### Exit Criteria

- Event detail page presents full required data and action controls.

## M5 - About and Contact Pages

Goal: Complete trust/support pages and form UX.

### Tasks

| ID    | Task                                               | Status | Output                  | Notes                 |
| ----- | -------------------------------------------------- | ------ | ----------------------- | --------------------- |
| M5-T1 | Build about mission/vision/message content         | [ ]    | About narrative section | Completed.            |
| M5-T2 | Build team/partners cards with names and roles     | [ ]    | About team section      | Completed.            |
| M5-T3 | Add submission/publication policy summary          | [ ]    | Policy section          | Completed.            |
| M5-T4 | Build contact form (name/email/message)            | [ ]    | Contact form UI         | Completed.            |
| M5-T5 | Implement JS validation (required + email format)  | [ ]    | Validation logic        | Completed in main.js. |
| M5-T6 | Implement success/error Bootstrap Alerts           | [ ]    | Form feedback UX        | Completed in main.js. |
| M5-T7 | Add alternate contact information and social links | [ ]    | Support channels        | Completed.            |

### Exit Criteria

- About page is complete and contact page validation works with clear alerts.

## M6 - Design System, Responsiveness, and Accessibility

Goal: Ensure consistent blue-themed visual quality and usability.

### Tasks

| ID    | Task                                                   | Status | Output                 | Notes                                      |
| ----- | ------------------------------------------------------ | ------ | ---------------------- | ------------------------------------------ |
| M6-T1 | Apply blue palette tokens across components and states | [ ]    | Color-consistent UI    | Completed in global stylesheet.            |
| M6-T2 | Apply selected font (Cairo or Tajawal) globally        | [ ]    | Typography consistency | Cairo applied globally.                    |
| M6-T3 | Tune spacing, hierarchy, and card readability          | [ ]    | Visual polish          | Completed baseline pass.                   |
| M6-T4 | Ensure contrast, focus states, and keyboard navigation | [ ]    | A11y baseline          | Requires focused accessibility audit.      |
| M6-T5 | Final responsive pass for all pages                    | [ ]    | Layout stability       | Requires manual viewport QA checklist run. |

### Exit Criteria

- The full site is visually cohesive, readable, responsive, and accessible.

## M7 - QA, Rubric Compliance, and Pre-Delivery Validation

Goal: Verify scoring alignment and remove defects.

### Tasks

| ID    | Task                                                  | Status | Output                  | Notes                                                       |
| ----- | ----------------------------------------------------- | ------ | ----------------------- | ----------------------------------------------------------- |
| M7-T1 | Run full navigation/link checks across all pages      | [ ]    | Link validation report  |                                                             |
| M7-T2 | Validate all functional requirements FR-01 to FR-14   | [ ]    | FR checklist signed     |                                                             |
| M7-T3 | Validate non-functional requirements NFR-01 to NFR-05 | [ ]    | NFR checklist signed    |                                                             |
| M7-T4 | Confirm Bootstrap component usage coverage            | [ ]    | Bootstrap mapping check |                                                             |
| M7-T5 | Validate mandatory homepage team IDs presence         | [ ]    | Compliance check        |                                                             |
| M7-T6 | Fix defects and run regression pass                   | [ ]    | Stable build candidate  | Initial defect fixes applied; full regression pass pending. |

### Exit Criteria

- No critical gaps against PRD/rubric and build is ready for deployment.

## M8 - Deployment and Submission Readiness

Goal: Publish online and prepare final handoff.

### Tasks

| ID    | Task                                          | Status | Output                | Notes |
| ----- | --------------------------------------------- | ------ | --------------------- | ----- |
| M8-T1 | Publish project on GitHub repository (Public) | [ ]    | Public repo           |       |
| M8-T2 | Enable GitHub Pages from main/root            | [ ]    | Live URL              |       |
| M8-T3 | Validate live site behavior and links         | [ ]    | Live QA check         |       |
| M8-T4 | Prepare final ZIP package (site files only)   | [ ]    | Submission ZIP        |       |
| M8-T5 | Prepare email payload (team IDs + hosted URL) | [ ]    | Ready-to-send message |       |

### Exit Criteria

- Website is online, verified, and submission assets are ready.

## Dependency Map

- M0 must complete before M1.
- M1 must complete before M2, M3, M4, M5.
- M2 to M5 must complete before M6.
- M6 must complete before M7.
- M7 must complete before M8.

## Requirement Coverage Matrix

| Requirement Group                  | Covered In Milestone(s) |
| ---------------------------------- | ----------------------- |
| Page structure and semantic layout | M1, M2, M3, M4, M5      |
| Blue theme and typography          | M0, M6                  |
| JavaScript interactivity           | M3, M5                  |
| Bootstrap components and grid      | M1 to M7                |
| UX journeys and behavior           | M2 to M6                |
| QA and rubric alignment            | M7                      |
| Hosting and submission             | M8                      |

## Progress Summary

- Milestones completed: 4/9 (M0, M1, M4, M5)
- Tasks completed: 37/46
- Current phase: Responsive + accessibility QA hardening with QA stabilization (M2, M3, M6, M7 partially in progress)
- Implementation status: Active development completed for core pages; deployment not started

## Change Log

| Date       | Change                                                        | By      |
| ---------- | ------------------------------------------------------------- | ------- |
| 2026-04-25 | Initial milestone plan created                                | Copilot |
| 2026-04-25 | Implemented core website files and updated milestone statuses | Copilot |
| 2026-04-25 | Applied defect fixes and moved regression task to in progress | Copilot |

| 2026-04-26 | Final audit hardening: fixed event action duplicate handlers, repeat calendar/share clicks, stable multilingual location filtering, mobile nav/hero/footer responsiveness, skip link/accessibility labels, dark theme form/card polish, and non-placeholder social URLs. | ChatGPT |
