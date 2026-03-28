---
phase: 03-home-page
plan: "02"
subsystem: home-page
tags: [services, bento-grid, testimonials, page, next.js, tailwind]
dependency_graph:
  requires: [03-home-page/03-01]
  provides: [home-services, home-testimonials, home-page-complete]
  affects: [mho-proposal/app/page.tsx]
tech_stack:
  added: []
  patterns: [bento-grid-12col, server-component, md3-color-tokens, font-variation-settings]
key_files:
  created: []
  modified:
    - mho-proposal/app/page.tsx
decisions:
  - "Plain <img> tag (not next/image) for Holistic Add-ons external Google URL — simpler in an overflow-hidden container, no domain allowlist needed"
  - "fontVariationSettings FILL=1 inline style on format_quote icons — overrides globals.css FILL=0 default to render filled variant"
metrics:
  duration: "~3 minutes"
  completed: "2026-03-28"
  tasks_completed: 2
  files_modified: 1
---

# Phase 03 Plan 02: Services Bento Grid and Testimonials Summary

Services bento grid (12-column, 4 cards in 8+4/4+8 pattern) and Testimonials (3 patient quotes, filled icons, colored avatars) added to complete all 4 home page sections.

## What Was Built

### Task 1 — Services Bento Grid (commit: 81b32a9)

Replaced the `{/* Services Section */}` placeholder in `mho-proposal/app/page.tsx` with the full bento grid:

- Section wrapper: `py-32 px-6`, centered header "Summary of Services"
- Grid: `grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[600px]`
- Card 1 — Psychiatric Evaluations (`md:col-span-8`): `bg-surface-container-high`, `psychology` icon, "Learn More" button with `hover:gap-4` animation, decorative blur circle
- Card 2 — Medication Management (`md:col-span-4`): `bg-secondary-container`, `medication` icon, "View Details" pill button
- Card 3 — Therapy & Coaching (`md:col-span-4`): `bg-tertiary-container`, `forum` icon, `text-on-tertiary-container`, "Individual & Couples" label
- Card 4 — Holistic Add-ons (`md:col-span-8`): `bg-surface-container-highest`, Google-hosted `<img>` in overflow-hidden container, MINDFULNESS / NUTRITION / SLEEP HYGIENE tag chips

### Task 2 — Testimonials (commit: 7fa51d5)

Replaced the `{/* Testimonials Section */}` placeholder with the full Testimonials section:

- Section: `py-32 px-6 bg-surface`
- "Kind Words" h2 headline
- 3-column grid at `md` (`grid-cols-1 md:grid-cols-3 gap-12`)
- Sarah J.: `text-tertiary` filled `format_quote`, `bg-secondary-container` avatar, Patient since 2022
- Mark T.: `text-primary` filled `format_quote`, `bg-primary-fixed` avatar, Patient since 2023
- Elena R.: `text-on-secondary-fixed-variant` filled `format_quote`, `bg-tertiary-fixed` avatar, Patient since 2021
- All attribution rows use `pt-4 border-t border-outline-variant/20`
- `fontVariationSettings: "'FILL' 1"` inline style on all three quote icons

## Deviations from Plan

None — plan executed exactly as written. Plain `<img>` tag used for Holistic Add-ons image per plan note ("a plain `<img>` is acceptable and simpler").

## Known Stubs

None. All copy is verbatim from screen-examples/home.html. All four sections are fully wired with real content.

## Self-Check: PASSED

- `mho-proposal/app/page.tsx` exists and contains all required content
- Commit `81b32a9` — Task 1 (Services Bento Grid)
- Commit `7fa51d5` — Task 2 (Testimonials)
- Build passed (Next.js static export, all 6 routes rendered)
- No purple used anywhere in page.tsx
- No "use client" directive — remains a server component
