---
phase: 04-inner-pages
plan: 02
subsystem: services-page
tags: [services, bento-grid, next-js, server-component, tailwind]
dependency_graph:
  requires: [04-01]
  provides: [services-page]
  affects: [vercel-deploy]
tech_stack:
  added: []
  patterns: [server-component, bento-grid, material-symbols, google-hosted-img]
key_files:
  created: []
  modified:
    - mho-proposal/app/services/page.tsx
decisions:
  - "Services h1 uses font-bold (Manrope sans-serif) deliberately — NOT font-serif/font-headline per services.html"
  - "Step number circles use font-serif for the numeric label only — consistent with screen-example"
  - "Plain img tags used for Google-hosted images — avoids next/image domain allowlist"
  - "Both sections implemented in one write instead of two separate task edits — plan was atomic"
metrics:
  duration: "2 minutes"
  completed: "2026-03-28"
  tasks_completed: 2
  files_modified: 1
---

# Phase 4 Plan 02: Services Page Summary

## One-liner

Full Services page — bento grid with 4 service cards, What to Expect steps, and gradient CTA — faithful to services.html using Manrope bold h1 and rounded-[2rem] cards.

## What Was Built

Replaced the stub at `mho-proposal/app/services/page.tsx` with a complete server component implementing all 4 sections from `screen-examples/services.html`:

1. **Hero** — Left-aligned with `pt-32`, bold sans-serif h1 (Manrope `font-bold`), and descriptive paragraph.

2. **Services Bento Grid** — 4 cards on a 12-col grid:
   - Psychiatric Evaluations (8-col): icon, h2, description, bullet list, learn-more button with `group-hover:gap-3`, decorative background image
   - Medication Management (4-col): green `bg-primary-container` card, Focus Areas sub-block
   - Integrative Therapy (4-col): warm `bg-secondary-container` card, Explore Modalities button
   - Conditions We Treat (8-col): 6-condition grid with icons, divider line with screening note

3. **What to Expect** — Asymmetric two-column layout: left image with `rounded-[3rem]` and decorative blur elements (`bg-tertiary-fixed`, `bg-primary-fixed`); right side with 3 numbered steps using `font-serif` circle numbers.

4. **Final CTA** — Centered section with gradient primary button (`from-primary to-primary-container`) and secondary button, both linking to `/contact`.

## Commits

| Task | Commit | Files |
|------|--------|-------|
| Tasks 1+2 (combined) | 902fe42 | mho-proposal/app/services/page.tsx |

## Deviations from Plan

None — plan executed exactly as written. Tasks 1 and 2 were combined into a single write since writing the full file from scratch is atomic — no placeholder-then-replace cycle needed.

## Self-Check: PASSED

- [x] `mho-proposal/app/services/page.tsx` exists with 215+ lines
- [x] Commit `902fe42` verified
- [x] Build passes (all 8 routes including /services)
- [x] All acceptance criteria met (pt-32, font-bold h1, rounded-[2rem], all 4 cards, all 3 steps, gradient CTA, /contact links, no 'use client')
- [x] No purple colors
- [x] No stubs — all content wired from screen-examples/services.html verbatim
