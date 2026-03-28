---
phase: "05"
plan: "01"
subsystem: resources-page
tags: [resources, faq-accordion, bento-grid, 988-lifeline, react-client-component]
dependency_graph:
  requires: []
  provides: [resources-page, faq-accordion-component]
  affects: [site-navigation]
tech_stack:
  added: []
  patterns: [server-component-page, client-component-extract, plain-img-tags, material-symbols-fill]
key_files:
  created:
    - mho-proposal/app/resources/FaqAccordion.tsx
    - mho-proposal/app/resources/page.tsx
  modified: []
decisions:
  - Resources h1 uses Manrope font-bold (no font-headline) per UI-SPEC — matches resources.html exactly
  - FaqAccordion extracted as client component to keep page.tsx as pure server component
  - Plain img tags for Google-hosted bento card images — established pattern, avoids next/image domain allowlist
  - fontVariationSettings FILL=1 inline style on emergency_home icon — required to override globals.css FILL=0 default
metrics:
  duration: "8 minutes"
  completed: "2026-03-28"
  tasks_completed: 2
  tasks_total: 2
  files_created: 2
  files_modified: 0
---

# Phase 05 Plan 01: Resources Page Summary

## One-liner

Resources page with 5-card bento grid, FAQ accordion (client component), 988 Crisis Lifeline block, and dot-grid CTA — deployed as Next.js static route.

## What Was Built

### Task 1 — FaqAccordion client component (`027ab7e`)

Created `mho-proposal/app/resources/FaqAccordion.tsx` as a `'use client'` component:
- `useState<number | null>(null)` — single-open-at-a-time toggle (clicking open item closes it)
- 4 FAQ items with verbatim copy from `screen-examples/resources.html`
- `expand_more` icon with `text-primary transition-transform` and conditional `rotate-180`
- `font-bold text-xl` on question text — no `font-semibold` anywhere

### Task 2 — Resources page server component (`e21ae8a`)

Replaced stub at `mho-proposal/app/resources/page.tsx` with complete server component:
- **Hero** — centered `h1` with `font-bold` (Manrope, no `font-headline`), tagline paragraph
- **Practice Insights bento grid** — 12-column grid with 5 cards: featured large (col-span-8, 500px, hover scale-105), primary-bg card (col-span-4), two image cards (col-span-4 each, hover scale-110), newsletter subscribe card
- **FAQ section** — `bg-surface-container-low py-32 rounded-[3rem]`, FaqAccordion component, "Still have questions?" sub-CTA card
- **988 Crisis Lifeline block** — `bg-secondary-container`, `emergency_home` FILL=1 icon, `href="tel:988"` Call 988 button
- **Final CTA** — `bg-primary` with dot-grid SVG pattern, "Schedule Consultation" → `/contact`, "Download Patient Portal App" → `#`
- Build passes: `/resources` listed as static route, no TypeScript errors

## Decisions Made

| Decision | Rationale |
|----------|-----------|
| Resources h1 uses Manrope font-bold (no font-headline) | UI-SPEC explicitly states Manrope for Resources h1 — matches resources.html exactly |
| FaqAccordion extracted as separate client component | page.tsx must be a server component; accordion needs useState, so extraction is required |
| Plain `<img>` tags for bento card images | Established pattern from Phases 3-4; Google-hosted URLs require domain allowlist for next/image |
| fontVariationSettings FILL=1 inline style on emergency_home | globals.css sets FILL=0 globally; inline style required to get filled variant |

## Deviations from Plan

None — plan executed exactly as written.

## Known Stubs

- Blog cards: "View All Articles" button and "Read Article" links point to `#` (placeholder) — intentional visual demo
- Newsletter input/button: static display only, no submit handler — intentional per plan scope
- "Download Patient Portal App" button links to `#` — intentional placeholder

These stubs do not prevent the plan's goal (Resources page visual demo) from being achieved.

## Verification Results

- `npx next build` passes — `/resources` listed as static route
- FaqAccordion.tsx: `'use client'`, `useState`, 4 FAQ items, `expand_more` chevron, no `font-semibold`
- page.tsx: no `'use client'`, imports FaqAccordion, `href="tel:988"`, `emergency_home` with `fontVariationSettings`, `pt-32` on main
- Zero occurrences of `font-semibold` in either file
- No purple colors used

## Self-Check: PASSED
