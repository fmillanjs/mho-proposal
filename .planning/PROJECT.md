# MHO Proposal — Mental Health Office Website

## What This Is

A Next.js proposal website built to win an Upwork contract for a mental health and psychiatry practice. The site demonstrates our ability to deliver a warm, trustworthy, and elevated web presence with 5 core pages (Home, About, Services, Resources, Contact). Deployed live on Vercel as a working visual demo.

## Core Value

A polished, live demo that proves we can deliver exactly what the client described — warm, calming, professional, and conversion-ready.

## Requirements

### Validated

- Next.js project initialized with App Router — Phase 1
- Tailwind v4 design system with full MD3 color palette — Phase 1
- Google Fonts loaded (Noto Serif + Manrope) via next/font — Phase 1
- Material Symbols Outlined icons integrated — Phase 1
- Warm cream background (#fcf9f4) applied globally — Phase 1
- Earthy color palette (no purple) codified — Phase 1
- Typography hierarchy (Noto Serif headlines, Manrope body) — Phase 1
- Glass-effect sticky navigation bar across all pages — Phase 2
- Navigation routes between all 5 pages (client-side) — Phase 2
- "Book Consultation" CTA links to Contact page — Phase 2
- 4-column footer (branding, contact, hours, location) — Phase 2
- Mobile hamburger menu with active page indicator — Phase 2

### Active

- [ ] Convert 5 existing HTML screen-examples into Next.js pages
- [ ] Home page with strong first impression and clear messaging
- [ ] About page with mission, vision, and provider story
- [ ] Services page with clear breakdown of offerings
- [ ] Contact page with intake/inquiry form (visual only, no backend)
- [ ] Resources page with FAQ and blog placeholder
- [ ] Shared navigation and footer across all pages
- [ ] Responsive, mobile-friendly design
- [ ] Warm, earthy, calming aesthetic (soft neutrals, earthy hues — no purple)
- [ ] Tailwind CSS with existing color palette and typography (Noto Serif + Manrope)
- [ ] Push to GitHub (mho-proposal repo)
- [ ] Deploy to Vercel

### Out of Scope

- Backend form submission — visual demo only
- CMS or blog functionality — placeholder content only
- HIPAA compliance features — not needed for proposal
- OAuth or authentication — not relevant
- Real patient data or real practice branding — placeholder content

## Context

- Existing HTML examples in `screen-examples/` directory (5 pages with full Tailwind styling)
- Design uses Material Design 3 color tokens adapted to a warm, earthy palette
- Fonts: Noto Serif (headlines), Manrope (body/labels)
- Background: #fcf9f4 (warm cream), Primary: #516051 (sage green), Secondary: #725a41 (warm brown), Tertiary: #80503c (clay)
- Material Symbols Outlined icons used throughout
- Glass-effect navigation bar with backdrop blur
- Practice name "Grounded Sanctuary" is a placeholder
- This is a proposal for an Upwork job posting seeking a website designer/developer for a mental health office

## Constraints

- **Design fidelity**: Must match existing HTML screen-examples closely
- **Color**: Never use purple in any design element
- **Platform**: Next.js deployed on Vercel
- **Scope**: Visual demo only — no backend, no real data
- **Timeline**: Fast turnaround — this is a competitive proposal

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Next.js over static HTML | Best Vercel integration, SSG, image optimization, routing | -- Pending |
| Tailwind CSS (existing palette) | Already designed in Tailwind, maintain consistency | -- Pending |
| Visual demo only | Fastest path to a live proposal, backend not needed to win the contract | -- Pending |
| Placeholder branding | Client hasn't shared real practice name yet | -- Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd:transition`):
1. Requirements invalidated? -> Move to Out of Scope with reason
2. Requirements validated? -> Move to Validated with phase reference
3. New requirements emerged? -> Add to Active
4. Decisions to log? -> Add to Key Decisions
5. "What This Is" still accurate? -> Update if drifted

**After each milestone** (via `/gsd:complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-03-28 after Phase 2 completion*
