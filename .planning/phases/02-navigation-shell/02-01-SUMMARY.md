---
phase: 02-navigation-shell
plan: 01
subsystem: navigation
tags: [navbar, footer, layout, routing, mobile-menu, glass-effect]
dependency_graph:
  requires: [01-01]
  provides: [navigation-shell, page-stubs]
  affects: [03-home-page, 04-about-services, 05-resources-contact]
tech_stack:
  added: []
  patterns:
    - "'use client' directive on interactive components (Navbar) with usePathname for active detection"
    - "Server component Footer (no client JS needed)"
    - "next/link for all client-side routing — no full page reloads"
    - "Material Symbols Outlined for hamburger (menu/close) and footer icons"
    - "Glass nav: bg-[rgba(252,249,244,0.8)] backdrop-blur-md (not Tailwind stone-50/80)"
key_files:
  created:
    - mho-proposal/app/components/Navbar.tsx
    - mho-proposal/app/components/Footer.tsx
    - mho-proposal/app/about/page.tsx
    - mho-proposal/app/services/page.tsx
    - mho-proposal/app/resources/page.tsx
    - mho-proposal/app/contact/page.tsx
  modified:
    - mho-proposal/app/layout.tsx
    - mho-proposal/app/page.tsx
decisions:
  - "Glass nav uses exact rgba value bg-[rgba(252,249,244,0.8)] to match screen-examples, not stone-50/80 Tailwind shorthand"
  - "Footer is a server component — no interactivity needed, zero client JS"
  - "Active link detection: pathname === '/' for Home, pathname.startsWith(href) for others"
  - "useEffect on pathname closes mobile menu on route change (no onClick needed on each link, but onClick also added as belt-and-suspenders)"
metrics:
  duration_minutes: 8
  completed_date: "2026-03-28"
  tasks_completed: 2
  tasks_total: 2
  files_created: 6
  files_modified: 2
---

# Phase 02 Plan 01: Navigation Shell Summary

**One-liner:** Glass-effect sticky navbar with usePathname active indicator and mobile hamburger, plus 4-column footer, wired into root layout with 5 route stubs.

## What Was Built

### Navbar.tsx (client component)

- Fixed `top-0 z-50` glass nav using `bg-[rgba(252,249,244,0.8)] backdrop-blur-md`
- "Grounded Sanctuary" brand text linking to `/`
- Desktop nav links: Home, About, Services, Resources — hidden on mobile via `hidden md:flex`
- Active page detection via `usePathname()`: active = `text-primary font-semibold border-b-2 border-primary/30 pb-1`
- "Book Consultation" CTA button routing to `/contact` with gradient fill, hidden on mobile
- Mobile hamburger: `md:hidden` button with Material Symbols `menu`/`close` toggle
- Mobile dropdown panel: `bg-background/95 backdrop-blur-md` with all links stacked + CTA
- `useEffect` closes menu on pathname change (route navigation auto-closes)

### Footer.tsx (server component)

- Outer: `w-full rounded-t-[2rem] mt-20 bg-surface-container-low`
- Grid: `grid-cols-1 md:grid-cols-4` with 4 columns
  - Column 1: "Grounded Sanctuary" brand + tagline + Material Symbols social icons
  - Column 2: Contact details — phone (555) 123-4567, email, HIPAA Intake link
  - Column 3: Office hours Mon-Thu / Fri / Sat-Sun
  - Column 4: Map placeholder image + "1200 Healing Way, Suite 400, Austin, TX 78701"
- Bottom bar: copyright left, "988 Crisis Lifeline" + "Privacy Policy" links right

### Root Layout (layout.tsx)

- Added imports for Navbar and Footer
- Body now: `<Navbar /> {children} <Footer />`
- Body class: `bg-background text-on-background antialiased`

### Page Stubs (5 routes)

All stubs use `pt-20` to clear the fixed nav:
- `/` — Home
- `/about` — About
- `/services` — Services
- `/resources` — Resources
- `/contact` — Contact

## Commits

| Hash | Description |
|------|-------------|
| 0cce3a3 | feat(02-01): add Navbar component and 5 route stubs |
| 64579a2 | feat(02-01): add Footer component and wire nav shell into root layout |

## Requirements Satisfied

- NAV-01: Glass-effect sticky nav with backdrop blur
- NAV-02: All 5 nav links route correctly via next/link
- NAV-03: "Book Consultation" CTA navigates to /contact
- NAV-04: 4-column footer with branding, contact, hours, location
- NAV-05: Mobile hamburger menu toggles on small viewports
- NAV-06: Active page indicated with bold text and border-b-2

## Deviations from Plan

None — plan executed exactly as written.

## Known Stubs

The following page stubs are intentional placeholders — content is scoped to Phases 3-5:

| File | Stub content | Resolved in |
|------|-------------|-------------|
| app/page.tsx | "Home page content coming in Phase 3." | Phase 03 |
| app/about/page.tsx | "About page content coming in Phase 4." | Phase 04 |
| app/services/page.tsx | "Services page content coming in Phase 4." | Phase 04 |
| app/resources/page.tsx | "Resources page content coming in Phase 5." | Phase 05 |
| app/contact/page.tsx | "Contact page content coming in Phase 5." | Phase 05 |

These stubs are intentional and do not block this plan's goal (navigation shell). All stubs render correctly under the shared Navbar and Footer.

## Self-Check: PASSED

Files verified:
- mho-proposal/app/components/Navbar.tsx — EXISTS
- mho-proposal/app/components/Footer.tsx — EXISTS
- mho-proposal/app/about/page.tsx — EXISTS
- mho-proposal/app/services/page.tsx — EXISTS
- mho-proposal/app/resources/page.tsx — EXISTS
- mho-proposal/app/contact/page.tsx — EXISTS
- mho-proposal/app/layout.tsx — MODIFIED

Commits verified: 0cce3a3 and 64579a2 exist in git log.
Build: exits 0 with all 5 routes compiled as static.
