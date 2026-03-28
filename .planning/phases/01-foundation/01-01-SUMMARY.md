---
phase: 01-foundation
plan: 01
subsystem: ui
tags: [nextjs, tailwind, tailwindv4, google-fonts, material-symbols, md3, design-system]

# Dependency graph
requires: []
provides:
  - Next.js 16.2.1 project scaffolded at mho-proposal/ with App Router and Tailwind v4
  - Tailwind v4 @theme block with all 36 MD3 color tokens (sage green, warm brown, clay, cream)
  - Noto Serif (400, 700, italic) and Manrope (400, 600) via next/font CSS variable strategy
  - Material Symbols Outlined via Google Fonts CDN link in layout head
  - Smoke test page proving all four design subsystems render correctly
  - Production build succeeds (npm run build exits 0)
affects: [02-navigation, 03-home, 04-pages, 05-deployment]

# Tech tracking
tech-stack:
  added:
    - next@16.2.1
    - react@19
    - tailwindcss@4.2.2
    - "@tailwindcss/postcss (bundled)"
    - typescript@5
    - next/font/google (Noto_Serif, Manrope)
    - Material Symbols Outlined (Google Fonts CDN)
  patterns:
    - Tailwind v4 CSS-first @theme config in globals.css (no tailwind.config.ts)
    - next/font CSS variable strategy — fonts exposed as --font-noto-serif, --font-manrope on <html>
    - @theme references var(--font-noto-serif) enabling Tailwind utility classes font-headline, font-body, font-label
    - Material Symbols loaded via raw <link> tag (next/font cannot load icon fonts)

key-files:
  created:
    - mho-proposal/app/globals.css
    - mho-proposal/app/layout.tsx
    - mho-proposal/app/page.tsx
    - mho-proposal/package.json
    - mho-proposal/postcss.config.mjs
    - mho-proposal/tsconfig.json
    - mho-proposal/next.config.ts
  modified: []

key-decisions:
  - "Tailwind v4 @theme in globals.css (not tailwind.config.ts) — v4-native CSS-first approach; JS config is silently ignored without explicit @config directive"
  - "next/font CSS variable strategy for Noto Serif and Manrope — self-hosted on Vercel, zero layout shift, no external Google Fonts request for text fonts"
  - "Material Symbols via CDN <link> in layout head — next/font cannot load icon fonts; raw link is the correct approach"
  - "No purple values anywhere in the design system — hard constraint enforced and verified by grep"

patterns-established:
  - "Pattern: Tailwind color tokens as bg-primary, text-on-surface, bg-background (MD3 naming convention)"
  - "Pattern: Font roles as font-headline (Noto Serif), font-body (Manrope), font-label (Manrope)"
  - "Pattern: Material Symbols icon via <span className='material-symbols-outlined'>icon_name</span>"

requirements-completed: [SETUP-01, SETUP-02, SETUP-03, SETUP-04, DESIGN-01, DESIGN-02, DESIGN-03]

# Metrics
duration: 4min
completed: 2026-03-28
---

# Phase 01 Plan 01: Foundation Summary

**Next.js 16.2.1 scaffolded with Tailwind v4 @theme (36 MD3 tokens), Noto Serif + Manrope via next/font CSS variables, and Material Symbols CDN — all verified by a smoke test page and passing production build.**

## Performance

- **Duration:** 4 min
- **Started:** 2026-03-28T13:21:40Z
- **Completed:** 2026-03-28T13:25:15Z
- **Tasks:** 2
- **Files modified:** 7

## Accomplishments

- Next.js 16.2.1 project at mho-proposal/ with App Router, Tailwind v4, TypeScript — production build exits 0
- Complete MD3 design system: 36 color tokens in Tailwind v4 @theme block (sage green primary, warm brown secondary, clay tertiary, cream background), zero purple values
- Typography system: Noto Serif (400/700/italic) and Manrope (400/600) via next/font CSS variable strategy, referenced in @theme as font-headline/font-body/font-label
- Material Symbols Outlined icons integrated via Google Fonts CDN link — verified rendering in smoke test

## Task Commits

Each task was committed atomically:

1. **Task 1: Scaffold Next.js project and configure design system** - `eb6f4d2` (feat)
2. **Task 2: Create smoke test page verifying all design system elements** - `3b324b3` (feat)

**Plan metadata:** (pending final commit)

## Files Created/Modified

- `mho-proposal/app/globals.css` - Tailwind v4 @import + full 36-token MD3 @theme block, body defaults, .material-symbols-outlined settings
- `mho-proposal/app/layout.tsx` - Root layout with Noto_Serif + Manrope next/font setup, Material Symbols CDN link, font CSS variables on html element
- `mho-proposal/app/page.tsx` - Smoke test page: Noto Serif headline, Manrope body, Material Symbols heart icon, primary-colored button
- `mho-proposal/package.json` - next@16.2.1, react@19, tailwindcss@4.2.2 dependencies
- `mho-proposal/postcss.config.mjs` - @tailwindcss/postcss config (v4-correct format)
- `mho-proposal/tsconfig.json` - TypeScript config (auto-generated)
- `mho-proposal/next.config.ts` - Next.js config with Turbopack

## Decisions Made

- **Tailwind v4 @theme in globals.css** — v4-native CSS-first approach. No tailwind.config.ts generated or needed; JS config is silently ignored in v4 without explicit @config directive.
- **next/font CSS variable strategy** — Fonts self-hosted on Vercel, zero layout shift. CSS variables (--font-noto-serif, --font-manrope) set on html element and referenced in @theme.
- **Material Symbols via CDN link** — next/font cannot load icon fonts (uses ligature rendering). Raw <link> in layout <head> is the correct approach per Next.js docs.
- **No purple** — Verified via grep; zero matches across entire globals.css.

## Deviations from Plan

None — plan executed exactly as written.

The scaffold prompts (React Compiler? and AGENTS.md?) answered with `yes n | npx create-next-app...` to proceed non-interactively. This was an implementation detail, not a plan deviation. The resulting scaffold matched the expected structure exactly.

## Issues Encountered

- `create-next-app` presents two interactive prompts ("React Compiler?" and "AGENTS.md?") that block when stdin is not a TTY. Resolved by using `yes n | npx create-next-app...` to pipe "n" answers to both prompts. No impact on output.
- `next-env.d.ts` is in mho-proposal/.gitignore (correct — it's auto-generated at build time). Excluded from commit per gitignore.

## User Setup Required

None — no external service configuration required for this phase. Material Symbols renders from Google Fonts CDN; no API keys needed.

## Next Phase Readiness

- All design system tokens available as Tailwind utility classes (bg-primary, text-on-surface, bg-background, font-headline, etc.)
- Both fonts verified loading via next/font CSS variable strategy
- Material Symbols icons verified rendering as glyphs
- Phase 2 (navigation) can immediately use all tokens — no blockers

---
*Phase: 01-foundation*
*Completed: 2026-03-28*
