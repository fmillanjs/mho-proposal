# Roadmap: MHO Proposal Website

## Overview

Five phases take the project from a blank Next.js scaffold to a live, polished mental health office proposal site on Vercel. Phase 1 lays the foundation (project setup and design system). Phase 2 builds the shared navigation shell. Phases 3 and 4 fill in the five content pages. Phase 5 deploys the live demo and validates the full experience end-to-end.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Foundation** - Next.js project scaffold with design system, fonts, icons, and Tailwind palette (completed 2026-03-28)
- [x] **Phase 2: Navigation Shell** - Shared glass-effect nav bar and footer wired across all pages (completed 2026-03-28)
- [x] **Phase 3: Home Page** - Full hero, philosophy, services bento grid, and testimonials sections (completed 2026-03-28)
- [x] **Phase 4: Inner Pages** - About, Services pages built and matching screen-examples (completed 2026-03-28)
- [x] **Phase 5: Resources, Contact & Deploy** - Resources and Contact pages complete, site live on Vercel (completed 2026-03-28)

## Phase Details

### Phase 1: Foundation
**Goal**: The Next.js project exists with the full design system loaded and ready for page building
**Depends on**: Nothing (first phase)
**Requirements**: SETUP-01, SETUP-02, SETUP-03, SETUP-04, DESIGN-01, DESIGN-02, DESIGN-03
**Success Criteria** (what must be TRUE):
  1. Next.js app boots locally with App Router and no errors
  2. Tailwind config contains the full MD3 color palette (cream background, sage green, warm brown, clay) and no purple values
  3. Noto Serif and Manrope fonts render correctly in the browser
  4. Material Symbols Outlined icons display when used in a component
**Plans:** 1/1 plans complete

Plans:
- [x] 01-01-PLAN.md — Scaffold Next.js project, configure Tailwind v4 design system, fonts, icons, and smoke test page

**UI hint**: yes

### Phase 2: Navigation Shell
**Goal**: Every page shares the same glass-effect sticky nav and footer, with routing and mobile responsiveness working
**Depends on**: Phase 1
**Requirements**: NAV-01, NAV-02, NAV-03, NAV-04, NAV-05, NAV-06
**Success Criteria** (what must be TRUE):
  1. The glass-effect sticky nav bar appears on every page with backdrop blur visible
  2. Clicking each nav link routes to the correct page without a full page reload
  3. The "Book Consultation" CTA button in the nav navigates to the Contact page
  4. The shared footer shows contact details, office hours, location, and social links
  5. On a mobile viewport the nav collapses to a hamburger menu (or equivalent) and the active page is visually indicated
**Plans:** 1/1 plans complete

Plans:
- [x] 02-01-PLAN.md — Navbar (glass effect, mobile hamburger, active indicator, CTA) + Footer (4-column) + 5 page stubs + layout wiring

**UI hint**: yes

### Phase 3: Home Page
**Goal**: The Home page is visually complete and faithful to the screen-example, with responsive layout and design system polish
**Depends on**: Phase 2
**Requirements**: HOME-01, HOME-02, HOME-03, HOME-04, HOME-05, HOME-06, DESIGN-04, DESIGN-05, DESIGN-06
**Success Criteria** (what must be TRUE):
  1. The hero section shows the headline, tagline, dual CTA buttons, hero image, and decorative blur element
  2. The philosophy section renders a pull quote, feature cards, and the "Sanctuary Promise" block
  3. The services bento grid displays 4 service cards at varying sizes
  4. Three patient testimonial quotes appear in the testimonials section
  5. The page is responsive on mobile, tablet, and desktop viewports and hover effects are visible
**Plans:** 2/2 plans complete

Plans:
- [x] 03-01-PLAN.md — Hero section (headline, tagline, dual CTAs, hero image, decorative blur) + Philosophy section (quote, feature cards, Sanctuary Promise)
- [x] 03-02-PLAN.md — Services bento grid (4 cards, 12-column layout) + Testimonials (3 patient quotes)

**UI hint**: yes

### Phase 4: Inner Pages
**Goal**: The About and Services pages are complete, faithful to their screen-examples, and accessible from the nav
**Depends on**: Phase 3
**Requirements**: ABOUT-01, ABOUT-02, ABOUT-03, ABOUT-04, SERV-01, SERV-02, SERV-03
**Success Criteria** (what must be TRUE):
  1. The About page displays mission/vision content, the provider story, and the practice values section
  2. The Services page lists all four service offerings (Psychiatric Evaluations, Medication Management, Therapy & Coaching, Holistic Add-ons) with individual detail sections
  3. Both pages visually match their respective screen-examples layouts
**Plans:** 2/2 plans complete

Plans:
- [x] 04-01-PLAN.md — About page (hero, mission/vision bento, team gallery, office space gallery, final CTA)
- [x] 04-02-PLAN.md — Services page (hero, bento grid with 4 service cards, what-to-expect steps, final CTA)

**UI hint**: yes

### Phase 5: Resources, Contact & Deploy
**Goal**: The site is complete with all five pages live on Vercel and the full experience viewable at a public URL
**Depends on**: Phase 4
**Requirements**: RES-01, RES-02, RES-03, RES-04, CONT-01, CONT-02, CONT-03, CONT-04, SETUP-05, SETUP-06
**Success Criteria** (what must be TRUE):
  1. The Resources page has an expandable FAQ, a blog/articles placeholder, and a visible 988 Crisis Lifeline link
  2. The Contact page displays a visual inquiry form (no submission required), office location, and office hours
  3. The GitHub repo (mho-proposal) exists and the code is pushed
  4. The site is live at a Vercel URL and all five pages load without errors
**Plans:** 3/3 plans complete

Plans:
- [x] 05-01-PLAN.md — Resources page (hero, Practice Insights bento grid, FAQ accordion, 988 block, final CTA)
- [x] 05-02-PLAN.md — Contact page (988 banner, inquiry form, office details sidebar, map placeholder)
- [x] 05-03-PLAN.md — GitHub repo creation, Vercel deployment, end-to-end verification

**UI hint**: yes

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4 → 5

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation | 1/1 | Complete   | 2026-03-28 |
| 2. Navigation Shell | 1/1 | Complete   | 2026-03-28 |
| 3. Home Page | 2/2 | Complete   | 2026-03-28 |
| 4. Inner Pages | 2/2 | Complete   | 2026-03-28 |
| 5. Resources, Contact & Deploy | 3/3 | Complete   | 2026-03-28 |
