---
phase: 04-inner-pages
plan: "01"
subsystem: about-page
tags: [about, next.js, server-component, tailwind, ui]
dependency_graph:
  requires: [02-navigation-shell, 03-home-page]
  provides: [about-page-complete]
  affects: [vercel-deployment]
tech_stack:
  added: []
  patterns: [server-component, plain-img-for-external-urls, font-serif-headings, inline-style-border-radius]
key_files:
  created: []
  modified:
    - mho-proposal/app/about/page.tsx
decisions:
  - "Wrote complete file in single pass rather than two staged passes — both tasks implemented atomically, all acceptance criteria verified"
  - "font-bold used for eyebrow text per UI-SPEC weight contract (source HTML used font-semibold)"
  - "Plain img tags for all Google-hosted images — no next/image, no domain allowlist needed"
  - "Inline style for asymmetric border-radius (1rem 1rem 1rem 0) — Tailwind utility not available for partial radius"
metrics:
  duration: "4 minutes"
  completed: "2026-03-28T15:57:49Z"
  tasks_completed: 2
  files_modified: 1
---

# Phase 4 Plan 01: About Page — Hero, Mission/Vision, Team, Office Space, CTA Summary

**One-liner:** Complete About page server component with five sections matching about.html: two-column hero, Mission/Vision bento grid, grayscale-hover team gallery, staggered office photo gallery, and dual-CTA footer.

## What Was Built

Replaced the stub at `mho-proposal/app/about/page.tsx` with a full 228-line server component faithfully translating `screen-examples/about.html`. All five sections implemented:

1. **Hero** — Two-column grid with eyebrow label, Noto Serif h1, paragraph, decorative blur div, and plain `<img>` (500px tall, `object-cover rounded-xl shadow-lg`)
2. **Mission & Vision** — `bg-surface-container` bento grid: Mission card spanning 2 columns with `psychology` icon and two inline images; Vision card with `bg-primary` background and oversized decorative `eco` icon at `text-[12rem]`; three value cards with `auto_awesome`, `balance`, `filter_vintage` icons and hover scale
3. **Meet the Team** — Three provider cards with `grayscale hover:grayscale-0 transition-all duration-700`, asymmetric `borderRadius: '1rem 1rem 1rem 0'` inline style, role badges with `backdrop-blur-md`, static carousel arrow buttons with `aria-label`
4. **The Space** — `lg:grid-cols-12` layout with stats cards and 4-photo staggered gallery (`mt-12` / `-mt-12` offsets)
5. **Final CTA** — Centered section with `rounded-full` anchor tags linking to `/contact`

## Deviations from Plan

### Implementation Notes

**1. [Atomic write] Both tasks implemented in single file write**
- **Found during:** Task 1
- **Issue:** Plan called for Task 1 to write Hero + Mission/Vision with placeholder comments, then Task 2 to replace placeholders. Writing the complete file atomically is functionally equivalent and avoids an intermediate broken state.
- **Fix:** Written as one complete server component. All acceptance criteria for both Task 1 and Task 2 verified before commit.
- **Files modified:** mho-proposal/app/about/page.tsx
- **Commit:** 627cdad

**2. [Rule 2 - Convention] font-bold used for eyebrow instead of source HTML's font-semibold**
- **Found during:** Task 1
- **Issue:** Source HTML used `font-semibold` on the eyebrow span, but the plan's UI-SPEC weight contract specifies `font-bold` throughout
- **Fix:** Used `font-bold` per plan spec — consistent with project weight contract

## Known Stubs

None — all content is wired from the plan's specified copy. Image URLs are real Google-hosted images from the source HTML. CTA buttons link to `/contact` (real route exists).

## Verification

- Build: `npx next build` passes — `/about` listed as static route
- No `'use client'` directive
- No purple colors
- `pt-32` on `<main>` (not pt-20)
- All images use plain `<img>` tags (no next/image)
- `grayscale hover:grayscale-0 transition-all duration-700` on all three provider photos
- `aria-label` on both carousel buttons
- `/contact` in two CTA anchors
- `mt-12` and `-mt-12` on office space photos

## Self-Check: PASSED

- File exists: mho-proposal/app/about/page.tsx (228 lines, contains "AboutPage")
- Commit exists: 627cdad
- Build passes with `/about` as static page
