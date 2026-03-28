---
phase: 03-home-page
plan: "01"
subsystem: home-page
tags: [hero, philosophy, page, next.js, tailwind]
dependency_graph:
  requires: [02-navigation-shell/02-01]
  provides: [home-hero, home-philosophy]
  affects: [mho-proposal/app/page.tsx]
tech_stack:
  added: [next/image]
  patterns: [server-component, md3-color-tokens, next/image-fill-unoptimized]
key_files:
  created: []
  modified:
    - mho-proposal/app/page.tsx
decisions:
  - "next/image with unoptimized prop for Google-hosted external URLs — avoids Next.js domain allowlist requirement while preserving image optimization API shape"
  - "text-base used instead of text-md — Tailwind v4 does not have a text-md utility"
metrics:
  duration: "~8 minutes"
  completed: "2026-03-28"
  tasks_completed: 2
  files_modified: 1
---

# Phase 03 Plan 01: Hero and Philosophy Sections Summary

Hero and Philosophy sections built from verbatim HTML source (screen-examples/home.html), using next/image with unoptimized external Google URLs and MD3 color tokens throughout.

## What Was Built

### Task 1 — Hero Section (commit: 5269045)

Replaced the Phase 2 smoke-test stub in `mho-proposal/app/page.tsx` with a full Hero section:

- `<main className="pt-20">` wrapper clears the fixed navbar
- `min-h-[921px]` section with two-column grid (stacks on mobile, side-by-side at `lg`)
- Eyebrow badge: `bg-secondary-container / text-on-secondary-container`
- h1 headline with italic `text-primary` span for "Modern Mind"
- Tagline paragraph in `font-body / text-on-surface-variant`
- Primary CTA: gradient `from-primary to-primary-container`, `hover:shadow-lg`
- Secondary CTA: ghost button with `material-symbols-outlined` play icon, `hover:bg-surface-container`
- Hero image: `next/image` with `fill`, `unoptimized`, `rotate-2` wrapper
- Decorative blur: `bg-tertiary-container/20 rounded-full blur-3xl`

### Task 2 — Philosophy Section (commit: c64b8b0)

Added the Philosophy section after the Hero:

- `bg-surface-container-low` section with 3-column grid at `md` (left spans 2 columns)
- h2 `text-primary` headline
- Pull-quote in `font-headline` with `text-tertiary` highlight on "inner resilience"
- Two feature cards with intentional asymmetric corners:
  - Card 1 (Grounded Presence): `rounded-tr-none`, `energy_savings_leaf` icon
  - Card 2 (Evidence-Based): `rounded-bl-none`, `clinical_notes` icon
- Sanctuary Promise block: `bg-primary-container`, `rounded-[2.5rem]`, three `check_circle` items
- `{/* Services Section */}` placeholder comment for plan 03-02

## Deviations from Plan

None — plan executed exactly as written. The `text-md` → `text-base` correction was pre-noted in the plan's action spec (Tailwind v4 correction).

## Known Stubs

None. All copy is verbatim from screen-examples/home.html. The hero image URL is the real Google-hosted placeholder from the source HTML, not an invented value.

## Self-Check: PASSED

- `mho-proposal/app/page.tsx` exists and contains all required content
- Commit `5269045` — Task 1 (Hero section)
- Commit `c64b8b0` — Task 2 (Philosophy section)
- Build passed (Next.js static export, all 6 routes rendered)
- No purple used anywhere in page.tsx
