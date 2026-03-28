# Requirements: MHO Proposal Website

**Defined:** 2026-03-28
**Core Value:** A polished, live demo that proves we can deliver exactly what the client described

## v1 Requirements

### Project Setup

- [x] **SETUP-01**: Next.js project initialized with App Router and Tailwind CSS
- [x] **SETUP-02**: Tailwind config includes full MD3 color palette from screen-examples
- [x] **SETUP-03**: Google Fonts loaded (Noto Serif + Manrope)
- [x] **SETUP-04**: Material Symbols Outlined icons integrated
- [x] **SETUP-05**: GitHub repo created (mho-proposal) and code pushed
- [x] **SETUP-06**: Vercel deployment configured and live

### Layout & Navigation

- [x] **NAV-01**: Shared glass-effect sticky navigation bar across all pages
- [x] **NAV-02**: Navigation links route between all 5 pages (Home, About, Services, Resources, Contact)
- [x] **NAV-03**: "Book Consultation" CTA button in nav (links to Contact page)
- [x] **NAV-04**: Shared footer with contact details, office hours, location, and social links
- [x] **NAV-05**: Mobile-responsive navigation (hamburger menu or equivalent)
- [x] **NAV-06**: Active page indicator in navigation

### Home Page

- [x] **HOME-01**: Hero section with headline, tagline, and dual CTA buttons
- [x] **HOME-02**: Hero image with decorative blur element
- [x] **HOME-03**: Philosophy section with quote, feature cards, and "Sanctuary Promise" block
- [x] **HOME-04**: Services bento grid with 4 service cards (varying sizes)
- [x] **HOME-05**: Testimonials section with 3 patient quotes
- [x] **HOME-06**: All sections match screen-examples/home.html layout and styling

### About Page

- [x] **ABOUT-01**: Mission and vision content section
- [x] **ABOUT-02**: Provider/team story section
- [x] **ABOUT-03**: Practice values or approach section
- [x] **ABOUT-04**: Page layout matches screen-examples/about.html

### Services Page

- [x] **SERV-01**: Clear breakdown of service offerings (Psychiatric Evaluations, Medication Management, Therapy & Coaching, Holistic Add-ons)
- [x] **SERV-02**: Individual service detail sections
- [x] **SERV-03**: Page layout matches screen-examples/services.html

### Resources Page

- [x] **RES-01**: FAQ section with expandable questions
- [x] **RES-02**: Blog/articles placeholder section
- [x] **RES-03**: Crisis resources link (988 Lifeline)
- [x] **RES-04**: Page layout matches screen-examples/resources.html

### Contact Page

- [x] **CONT-01**: Visual contact/inquiry form (name, email, phone, message, service interest)
- [x] **CONT-02**: Office location and contact information displayed
- [x] **CONT-03**: Office hours displayed
- [x] **CONT-04**: Page layout matches screen-examples/contact.html

### Design System

- [x] **DESIGN-01**: Warm cream background (#fcf9f4) applied globally
- [x] **DESIGN-02**: Earthy color palette (sage green primary, warm brown secondary, clay tertiary) — no purple
- [x] **DESIGN-03**: Typography hierarchy (Noto Serif for headlines, Manrope for body)
- [x] **DESIGN-04**: Responsive design works on mobile, tablet, and desktop
- [x] **DESIGN-05**: Smooth page transitions and hover effects
- [x] **DESIGN-06**: Placeholder images from external URLs (Google hosted images from examples)

## v2 Requirements

### Functionality

- **FUNC-01**: Contact form actually submits (Formspree or similar)
- **FUNC-02**: Blog/resources CMS integration
- **FUNC-03**: HIPAA-conscious intake form flow
- **FUNC-04**: SEO metadata and Open Graph tags
- **FUNC-05**: Accessibility audit and WCAG compliance

## Out of Scope

| Feature | Reason |
|---------|--------|
| Backend/API | Visual demo only, no server-side logic needed |
| Authentication | Not relevant for a practice website proposal |
| Real patient data | Placeholder content throughout |
| Payment processing | Not part of initial website scope |
| Custom domain | Vercel preview URL sufficient for proposal |
| Dark mode | Not mentioned in client requirements |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| SETUP-01 | Phase 1 | Complete |
| SETUP-02 | Phase 1 | Complete |
| SETUP-03 | Phase 1 | Complete |
| SETUP-04 | Phase 1 | Complete |
| SETUP-05 | Phase 5 | Complete |
| SETUP-06 | Phase 5 | Complete |
| NAV-01 | Phase 2 | Complete |
| NAV-02 | Phase 2 | Complete |
| NAV-03 | Phase 2 | Complete |
| NAV-04 | Phase 2 | Complete |
| NAV-05 | Phase 2 | Complete |
| NAV-06 | Phase 2 | Complete |
| HOME-01 | Phase 3 | Complete |
| HOME-02 | Phase 3 | Complete |
| HOME-03 | Phase 3 | Complete |
| HOME-04 | Phase 3 | Complete |
| HOME-05 | Phase 3 | Complete |
| HOME-06 | Phase 3 | Complete |
| ABOUT-01 | Phase 4 | Complete |
| ABOUT-02 | Phase 4 | Complete |
| ABOUT-03 | Phase 4 | Complete |
| ABOUT-04 | Phase 4 | Complete |
| SERV-01 | Phase 4 | Complete |
| SERV-02 | Phase 4 | Complete |
| SERV-03 | Phase 4 | Complete |
| RES-01 | Phase 5 | Complete |
| RES-02 | Phase 5 | Complete |
| RES-03 | Phase 5 | Complete |
| RES-04 | Phase 5 | Complete |
| CONT-01 | Phase 5 | Complete |
| CONT-02 | Phase 5 | Complete |
| CONT-03 | Phase 5 | Complete |
| CONT-04 | Phase 5 | Complete |
| DESIGN-01 | Phase 1 | Complete |
| DESIGN-02 | Phase 1 | Complete |
| DESIGN-03 | Phase 1 | Complete |
| DESIGN-04 | Phase 3 | Complete |
| DESIGN-05 | Phase 3 | Complete |
| DESIGN-06 | Phase 3 | Complete |

**Coverage:**
- v1 requirements: 34 total
- Mapped to phases: 34
- Unmapped: 0

---
*Requirements defined: 2026-03-28*
*Last updated: 2026-03-28 after roadmap creation (SETUP-05, SETUP-06 moved from Phase 1 to Phase 5 — GitHub push and Vercel deploy are final-step activities)*
