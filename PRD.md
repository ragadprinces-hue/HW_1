# Product Requirements Document (PRD)

## Project: SVU Virtual University Events Guide

## 1. Document Purpose

This PRD translates the assignment brief into a complete implementation blueprint for a multi-page static website titled:

- Arabic: دليل فعاليات الجامعة الافتراضية
- English working name: Virtual University Events Guide

The PRD defines scope, architecture, UX/UI, technology, file structure, content model, acceptance criteria, and delivery requirements.

## 2. Source Analysis Summary

The source file requires building a 5-page website using foundational web technologies only, with emphasis on structure, responsiveness, interactivity, Bootstrap usage, and visual creativity.

### Key non-functional constraints from the brief

- Website must be hosted online on a free service (recommended: GitHub Pages).
- Submission includes ZIP of the website only (no separate report).
- Homepage must include team member names and IDs.
- Team must send email before 2026-05-10 with:
  - Team IDs
  - Hosting URL
- Evaluation will happen online through submitted URL and student interview.

## 3. Product Vision

Create a clear, attractive, mobile-friendly university events portal that helps users discover events, filter what matters to them, and access event details quickly.

## 4. Goals and Success Criteria

### Goals

- Present events in an organized and engaging way.
- Provide useful discovery flows (highlighted events + filtering/search).
- Maintain consistent UX across 5 pages.
- Ensure accessibility and readability for Arabic content.

### Success metrics (project-level)

- All 5 required pages exist and are linked.
- Responsive behavior works on mobile/tablet/desktop.
- JavaScript interactivity works without errors.
- Bootstrap components are used meaningfully.
- Visual identity is cohesive (blue palette and legible Arabic-friendly font).

## 5. Target Users

- University students looking for activities.
- Faculty/staff/community visitors browsing upcoming events.
- Prospective participants who need date/location/category clarity.

## 6. In Scope

1. Five static HTML pages:
   - index.html
   - events.html
   - event.html
   - about.html
   - contact.html
2. Shared CSS and JS assets.
3. Bootstrap via CDN.
4. Event cards, quick categories, featured area, details page, and contact form validation.
5. Basic social/contact/footer information.

## 7. Out of Scope

- Backend services or databases.
- Real booking/payment flow.
- User authentication.
- Dynamic server-rendered pages.

## 8. Information Architecture (IA)

### Primary navigation

- الرئيسية (Home)
- الفعاليات (All Events)
- تفاصيل فعالية (Event Details)
- عن الدليل (About)
- اتصل بنا (Contact)

### Content hierarchy

1. Discovery layer:
   - Featured events
   - Quick categories
   - Latest events
2. Exploration layer:
   - Full list with search/filter tools
3. Decision layer:
   - Event details with CTA (add to calendar/share)
4. Trust layer:
   - About mission/team/policies
5. Support layer:
   - Contact form + alternate contact channels

## 9. Required Pages and UI Interfaces

## 9.1 Homepage (index.html)

### Required sections

- Header: logo + guide name + Bootstrap navbar.
- Featured this week: slider or horizontal cards.
- Quick categories: buttons or badges (culture, sports, music, family, etc.).
- Latest events: card/image grid.
- Footer: contact info, social links, copyright.
- Team members block: names + IDs (mandatory requirement).

### UI components

- Navbar
- Carousel or custom slider
- Badges / filter chips
- Cards
- Buttons
- Footer links/icons

## 9.2 All Events (events.html)

### Required sections

- Toolbar for search/filter by:
  - Date
  - Category
  - Location
- Grid/list of event cards containing:
  - Image
  - Title
  - Date
  - Place
  - Category
  - Short description
  - Details button linking to event.html

### UI components

- Form controls (input/select)
- Cards grid (Bootstrap Grid)
- Action buttons
- Empty-state message when no match (recommended UX)

## 9.3 Event Details (event.html)

### Required sections

- Event title, date(s), location.
- Static map image.
- Full description and image gallery.
- CTA buttons:
  - Add to calendar
  - Share
- Related events cards/links.

### UI components

- Hero/info header
- Gallery block
- CTA buttons
- Related cards section

## 9.4 About (about.html)

### Required sections

- Purpose/vision/mission of the platform.
- Team/partners block with thumbnails + names + roles.
- Simple publishing policy (how to submit an event + criteria).

### UI components

- Text content sections
- Profile cards
- Badge/list for policy points

## 9.5 Contact (contact.html)

### Required sections

- Contact form fields:
  - Name
  - Email
  - Message
- JavaScript validation:
  - Required fields
  - Email format
- Success/failure feedback through Bootstrap Alerts.
- Alternative contacts (email + social accounts).

### UI components

- Form
- Validation feedback
- Alert components
- Contact cards/links

## 10. UX Requirements

### UX principles

- Immediate event discoverability from homepage.
- Clear wayfinding through consistent navbar.
- Low cognitive load with chunked sections and predictable layouts.
- Fast scanning via cards, badges, dates, and locations.

### Core user journeys

1. Discover featured event:
   - Land on home -> view featured slider -> open details
2. Find specific event:
   - Open events page -> filter by category/date/location -> open details
3. Ask a question:
   - Open contact page -> fill form -> get success/error message

### UX behavior requirements

- Navigation highlights current page.
- All CTA buttons visibly interactive.
- Filter interactions update visible event list.
- Form errors are shown near fields and/or as alert.

## 11. Visual Design System (Blue Theme)

The user requested blue and its variations. The site should keep an energetic but academic look.

### Color palette (recommended)

- Primary: #0B5ED7 (Royal Blue)
- Primary Dark: #084298
- Primary Light: #4D9BFF
- Accent Cyan: #0EA5E9
- Soft Blue Background: #EEF5FF
- Neutral Surface: #FFFFFF
- Neutral Text: #1E293B
- Muted Text: #64748B
- Success: #198754
- Warning: #FFC107
- Danger: #DC3545

### Color usage rules

- Use primary blue for nav, main buttons, links, active states.
- Use soft blue backgrounds for section separation.
- Keep text high-contrast on light backgrounds.
- Use accent cyan sparingly for highlights/badges.

## 12. Typography

Based on Arabic content and project brief recommendations, choose one clear web font:

- Primary recommendation: Cairo
- Alternative: Tajawal
- Fallback: sans-serif

### Typography scale (recommended)

- H1: 2.0rem to 2.4rem, weight 700
- H2: 1.5rem to 1.8rem, weight 600
- Body: 1rem, weight 400-500
- Small meta text: 0.875rem

### Directionality

- Set Arabic pages to RTL where content is Arabic-heavy.
- Keep spacing and alignment consistent with direction.

## 13. Technical Stack and Architecture

### Required technologies

- HTML5 (multi-page structure)
- CSS3 (custom theme + responsive styles)
- JavaScript (frontend interactivity)
- Bootstrap 5 via CDN

### Architecture model

- Static multipage website (no backend).
- Shared assets architecture:
  - One global stylesheet
  - One global script file
  - Reusable component patterns in HTML (header/footer/cards)

### Suggested file structure

assets/
css/
styles.css
js/
main.js
img/
(logos, event images, map image placeholders)
index.html
events.html
event.html
about.html
contact.html
PRD.md

## 14. Functional Requirements

### FR-01 Navigation

- All pages include a consistent header with working links to all pages.

### FR-02 Homepage featured section

- Homepage displays featured events using slider or horizontal cards.

### FR-03 Categories quick access

- Homepage provides category badges/buttons for rapid exploration.

### FR-04 Latest events grid

- Homepage shows latest events in card/grid format.

### FR-05 Events listing

- events.html lists all event cards with required metadata.

### FR-06 Filtering/search

- Users can filter events by date/category/location.

### FR-07 Event details

- event.html shows full event data with static map image and gallery.

### FR-08 Event actions

- event.html includes add-to-calendar and share actions (frontend simulation acceptable).

### FR-09 Related events

- event.html includes related events links/cards.

### FR-10 About page

- about.html includes mission, team/partners, and basic publishing policy.

### FR-11 Contact form validation

- contact.html validates required fields and email format using JavaScript.

### FR-12 Alert feedback

- contact.html shows success/failure using Bootstrap Alerts.

### FR-13 Footer consistency

- Every page includes contact info, social links, and copyright.

### FR-14 Team IDs visibility

- Homepage must include participant names and IDs.

## 15. Non-Functional Requirements

### NFR-01 Responsiveness

- Layout must adapt across desktop, tablet, and mobile via Bootstrap Grid + CSS flex/grid.

### NFR-02 Usability

- Readable font sizes, clear spacing, and obvious interaction affordances.

### NFR-03 Performance

- Optimize image sizes and avoid unnecessary JS complexity.

### NFR-04 Code quality

- Organized files and clear internal comments in CSS/JS for key decisions.

### NFR-05 Compatibility

- Works in modern browsers (Chrome, Edge, Firefox).

## 16. Bootstrap Requirements Mapping

Must meaningfully use:

- Grid System
- Navbar
- Cards
- Buttons
- Forms
- Alerts
- Badges
- Modal (when useful)

Recommended optional add-ons:

- Modal for mock reservation flow
- Scroll-to-top button
- localStorage for category preference
- Optional dark mode toggle

## 17. Data Model (Frontend Static)

Each event object (hardcoded JS/HTML data) should include:

- id
- title
- category
- date
- location
- image
- shortDescription
- fullDescription
- featured (boolean)
- relatedEventIds (array)

## 18. Content Requirements

- Use event-themed imagery (free/license-safe or placeholders).
- Ensure each event card has concise, scannable metadata.
- Maintain consistent naming and date formatting.
- Include Arabic-friendly labels if the UI is Arabic.

## 19. SEO and Metadata (Recommended)

- Unique title tag for each page.
- Meta description per page.
- Open Graph basics (optional but recommended).
- Semantic HTML landmarks: header, nav, main, section, footer.

## 20. Accessibility Requirements

- Alt text for all meaningful images.
- Sufficient color contrast for text/buttons.
- Keyboard-friendly navigation and form interactions.
- Visible focus states for interactive controls.

## 21. Testing and QA Checklist

### Structure and navigation

- All five pages exist and are reachable from navbar.
- Header/Main/Footer present on every page.

### Responsive behavior

- Test at common widths (mobile, tablet, desktop).
- Verify card wrapping and navbar collapse behavior.

### JavaScript behavior

- Featured slider works (if implemented).
- Filters update event list correctly.
- Contact validation catches missing fields and bad email.

### Visual consistency

- Blue palette applied consistently.
- Font applied globally and readable.
- Spacing and component style coherence preserved.

### Content validation

- Team names and IDs appear on homepage.
- Event details page contains all required sections.

## 22. Evaluation Rubric Alignment

The implementation must optimize scoring for:

- HTML (20%): semantic structure, organization, working links.
- CSS (20%): clean responsive design, suitable colors/fonts.
- JavaScript (20%): useful interactivity (slider/filter/validation).
- Bootstrap (20%): valuable use of grid/components.
- Creativity (10%): unique visual identity and engaging details.
- Overall quality (10%): polish, consistency, low errors.

## 23. Delivery and Hosting Plan

### Project packaging

- Include complete site files in project ZIP.
- Do not include separate report (as per brief).

### Hosting (GitHub Pages)

1. Create public repository.
2. Upload site files with index.html at repository root.
3. Enable GitHub Pages from main/root.
4. Obtain hosted URL and verify all links.

### Mandatory communication

- Send email before 2026-05-10 containing:
  - Team IDs
  - Hosting URL

## 24. Risks and Mitigations

- Risk: Weak mobile layout
  - Mitigation: mobile-first checks + Bootstrap grid testing.
- Risk: Incomplete Bootstrap usage
  - Mitigation: map each required component to at least one page.
- Risk: Form validation bugs
  - Mitigation: test empty, invalid, and valid states.
- Risk: Missing required homepage IDs
  - Mitigation: explicit team section QA check.

## 25. Implementation Roadmap

1. Create folder/file skeleton.
2. Build shared header/footer/nav across all pages.
3. Build homepage sections and featured events.
4. Build events listing and filtering controls.
5. Build event details page with related events and actions.
6. Build about and contact pages.
7. Add JS for filtering, slider behavior, and form validation.
8. Apply responsive blue-themed design and typography.
9. Run QA checklist and fix issues.
10. Deploy to GitHub Pages and validate hosted links.

## 26. Final Acceptance Criteria (Definition of Done)

- All required pages and sections are implemented.
- Blue-based design system is consistently applied.
- Font is Arabic-friendly and readable (Cairo or Tajawal).
- UX flows (discover, filter, view details, contact) work correctly.
- Bootstrap and JavaScript requirements are fully satisfied.
- Homepage includes participant names and IDs.
- Project is deployed online and ready for review/interview.
