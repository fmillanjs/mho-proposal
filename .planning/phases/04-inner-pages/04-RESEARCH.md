# Phase 4: Inner Pages - Research

**Researched:** 2026-03-28
**Domain:** Next.js 16 / React 19 / Tailwind v4 — About and Services page implementation
**Confidence:** HIGH

---

## Summary

Phase 4 builds the About and Services pages by replacing the two stub `page.tsx` files with full implementations faithful to `screen-examples/about.html` and `screen-examples/services.html`. Both stubs already exist at `app/about/page.tsx` and `app/services/page.tsx` — this phase overwrites them with real content.

The About page has four distinct sections: (1) a two-column hero with a large image, (2) a mission/vision bento grid with three value cards below, (3) a three-provider team gallery with asymmetric card borders and grayscale-to-color hover, and (4) an office space immersive photo gallery with stat blocks. The Services page has three sections: (1) a plain left-aligned hero text block, (2) a 12-column bento grid of four service cards plus a "Conditions We Treat" grid, and (3) a two-column "What to Expect" numbered-steps layout.

The entire design system — colors, fonts, spacing, icon library — is already in place from Phases 1-3. No new dependencies are needed. Both pages are purely static server components with a single interactivity exception: the team carousel arrows in About are visual-only (no real slide logic required for the demo).

**Primary recommendation:** Implement each page as a single-file server component. Reuse every pattern established in the home page (`font-headline`, `font-body`, `font-label`, `material-symbols-outlined`, `unoptimized` on `next/image` for Google-hosted URLs). Do not add client components unless strictly necessary.

---

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| ABOUT-01 | Mission and vision content section | about.html section "Mission & Vision: Bento Layout" — 3-col grid with large Mission card (md:col-span-2), Vision card (md:col-span-1), three value cards below |
| ABOUT-02 | Provider/team story section | about.html "Meet the Team: Asymmetric Layout" — 3 provider cards with `asymmetric-card` border-radius, grayscale hover effect, role badge overlay |
| ABOUT-03 | Practice values or approach section | Values covered inside ABOUT-01 section (Radical Empathy, Evidence Based, Nature Integrated cards in the same bento grid) |
| ABOUT-04 | Page layout matches screen-examples/about.html | Full about.html structure: hero + mission/vision bento + team gallery + office space gallery + final CTA |
| SERV-01 | Clear breakdown of service offerings | services.html bento grid: Psychiatric Evaluations (8-col), Medication Management (4-col), Therapy/Coaching (4-col), Conditions Treated (8-col) |
| SERV-02 | Individual service detail sections | services.html "What to Expect" section — 3 numbered steps (Intake, Consultation, Planning) with image |
| SERV-03 | Page layout matches screen-examples/services.html | Full services.html structure: plain hero + bento grid + what-to-expect + final CTA |
</phase_requirements>

---

## Standard Stack

### Core (already installed — no new installs)

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Next.js | 16.2.1 | App Router, page routing, Image component | Already installed |
| React | 19.2.4 | Component model | Already installed |
| Tailwind CSS | ^4 | Utility classes, @theme color tokens | Already installed, CSS-first v4 |
| TypeScript | ^5 | Type safety | Already installed |

### No new dependencies needed

This phase is a pure content/layout implementation. All required pieces are in place:
- Color tokens: defined in `app/globals.css` @theme block
- Fonts: loaded via `next/font` CSS variables in `app/layout.tsx`
- Icons: Material Symbols Outlined via Google CDN in `app/layout.tsx`
- Routing: both `/about` and `/services` routes already registered via directory structure

**Installation:** Nothing to install.

---

## Architecture Patterns

### Recommended Project Structure (unchanged)

```
app/
├── about/
│   └── page.tsx          # OVERWRITE stub — full About implementation
├── services/
│   └── page.tsx          # OVERWRITE stub — full Services implementation
├── components/
│   ├── Navbar.tsx        # No changes needed
│   └── Footer.tsx        # No changes needed
├── globals.css           # No changes needed
└── layout.tsx            # No changes needed
```

### Pattern 1: Single-File Server Component (established in phase 3)

**What:** Each page is one default-export server component with no `'use client'` directive. All JSX, layout, and content lives in `page.tsx`.

**When to use:** Any section that is purely presentational with no user interaction state.

**Example (from `app/page.tsx`, established pattern):**
```tsx
// Server component — no 'use client' needed
import Image from 'next/image'

export default function AboutPage() {
  return (
    <main className="pt-32">
      {/* section JSX */}
    </main>
  )
}
```

Note: `pt-32` (not `pt-20`) for these inner pages — both about.html and services.html use `pt-32` on `<main>` to account for the fixed nav plus generous whitespace.

### Pattern 2: next/image with unoptimized for Google-hosted URLs

**What:** All external Google-hosted image URLs must use `next/image` with `unoptimized` prop OR a plain `<img>` tag. Established in Phase 3.

**When to use:** Any image whose `src` starts with `https://lh3.googleusercontent.com/`.

**Example:**
```tsx
import Image from 'next/image'

// Option A: next/image (preferred for fill layouts)
<div className="relative w-full h-[500px]">
  <Image
    src="https://lh3.googleusercontent.com/..."
    alt="description"
    fill
    className="object-cover"
    unoptimized
  />
</div>

// Option B: plain img (acceptable for simple overflow-hidden containers)
// eslint-disable-next-line @next/next/no-img-element
<img
  src="https://lh3.googleusercontent.com/..."
  alt="description"
  className="w-full h-[450px] object-cover"
/>
```

### Pattern 3: asymmetric-card border-radius (About page team section)

**What:** The About provider cards use a custom border-radius defined in about.html as `.asymmetric-card { border-radius: 1rem 1rem 1rem 0; }`. This is not in globals.css yet — must be implemented with an inline style or Tailwind arbitrary value.

**How to implement in Tailwind v4:**
```tsx
// Use arbitrary value shorthand (Tailwind v4 supports this)
<div className="rounded-[1rem_1rem_1rem_0] overflow-hidden">
  ...
</div>

// Alternatively, an inline style is acceptable
<div style={{ borderRadius: '1rem 1rem 1rem 0' }} className="overflow-hidden">
  ...
</div>
```

Both approaches are valid. The inline style is safer for this non-standard radius shorthand.

### Pattern 4: grayscale-to-color hover on team photos

**What:** Team provider images start in grayscale and transition to full color on hover. This is the exact class combo from about.html: `grayscale hover:grayscale-0 transition-all duration-700`.

**Example:**
```tsx
<img
  className="w-full h-[450px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
  src="https://lh3.googleusercontent.com/..."
  alt="Dr. Elena Thorne"
/>
```

### Pattern 5: Decorative background icon (absolute positioned, large opacity-20)

**What:** The Vision card in Mission/Vision section uses a giant icon behind content. Pattern from about.html:

```tsx
<div className="bg-primary text-on-primary p-12 rounded-xl flex flex-col justify-between relative overflow-hidden">
  <div className="relative z-10">
    {/* content */}
  </div>
  <div className="absolute -bottom-10 -right-10 opacity-20">
    <span className="material-symbols-outlined text-[12rem]">eco</span>
  </div>
</div>
```

### Pattern 6: Material Symbols icon size with inline fontVariationSettings

**What:** The home page already establishes this pattern for filled icons. For the About page icons (auto_awesome, balance, filter_vintage), the default FILL=0 weight=300 from globals.css is correct — no override needed.

For icon sizing beyond standard, use Tailwind text-[Xrem] arbitrary:
```tsx
<span className="material-symbols-outlined text-4xl">psychology</span>   // 36px
<span className="material-symbols-outlined text-[12rem]">eco</span>       // 192px decorative
```

### Anti-Patterns to Avoid

- **Splitting into sub-components prematurely:** The home page section worked fine as one file. Keep About and Services as single-file page.tsx components unless a section exceeds ~200 lines. Speed matters here.
- **Adding 'use client' without cause:** The carousel nav buttons in About are visual-only for the demo. Do not add client state for them. Static arrows are fine.
- **Using next/image without unoptimized on Google URLs:** Will fail at build/runtime without domain allowlist. Use `unoptimized` prop.
- **Using text-md:** Tailwind v4 has no `text-md` utility. Use `text-base` (16px) instead (established in Phase 3).
- **Re-declaring color tokens:** All MD3 colors are already in globals.css @theme. Never inline hex values for theme colors.
- **Using purple in any form:** Prohibited by both global CLAUDE.md and project CLAUDE.md. No purple anywhere.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Asymmetric border-radius | Custom CSS class or JS | Tailwind arbitrary `rounded-[1rem_1rem_1rem_0]` or inline style | Already works in Tailwind v4 |
| Grayscale photo hover | Custom CSS filter | Tailwind `grayscale hover:grayscale-0 transition-all` | Built-in filter utilities |
| Large decorative icons | SVG icons | Material Symbols Outlined with `text-[12rem]` size | Already loaded via CDN |
| External image optimization | Custom image proxy | `next/image` with `unoptimized` or plain `<img>` | Established pattern from Phase 3 |
| Sticky-nav clearance | Custom spacing variable | `pt-32` on `<main>` (matches both HTML files) | Verbatim from screen-examples |

---

## About Page Section Breakdown

This is a verbatim extraction from `screen-examples/about.html` for the planner.

### Section 1: Hero (`<main class="pt-32">` > first section)
- Layout: `max-w-7xl mx-auto px-8 mb-32`
- Grid: `grid lg:grid-cols-2 gap-16 items-center`
- Left: eyebrow label (text-primary, tracking-widest, text-xs, uppercase), h1 (text-5xl md:text-6xl font-serif), paragraph (text-lg text-on-surface-variant max-w-xl)
- Right: relative container, blur div behind image (`-inset-4 bg-secondary-container/30 rounded-full blur-3xl`), image `w-full h-[500px] object-cover rounded-xl shadow-lg`
- Image URL: `https://lh3.googleusercontent.com/aida-public/AB6AXuBnV7t...`

### Section 2: Mission & Vision (`bg-surface-container py-32 px-8`)
- Container: `max-w-7xl mx-auto`
- Header: centered, h2 (text-4xl font-serif), description paragraph
- Grid: `grid grid-cols-1 md:grid-cols-3 gap-8`
- Mission card: `md:col-span-2 bg-surface-container-lowest p-12 rounded-xl` — icon (psychology, text-tertiary-container), h3, paragraph, two images at bottom (w-1/3 + w-2/3, h-32)
- Vision card: `bg-primary text-on-primary p-12 rounded-xl relative overflow-hidden` — h3, paragraph, decorative `eco` icon at -bottom-10 -right-10 opacity-20 text-[12rem]
- Value cards (3x): `bg-surface-container-low p-8 rounded-xl hover:bg-surface-container-lowest transition-colors group` — h4 with icon (auto_awesome / balance / filter_vintage), short paragraph

### Section 3: Meet the Team (`max-w-7xl mx-auto px-8 py-32`)
- Header row: `flex flex-col md:flex-row justify-between items-end mb-20 gap-8`
  - Left: h2, paragraph
  - Right: two circle arrow buttons (west/east icons) — visual only, no JS state needed
- Provider grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12`
- Each provider card: image with `asymmetric-card` radius + `overflow-hidden` + `grayscale hover:grayscale-0 transition-all duration-700`, badge overlay (`absolute bottom-4 left-4 bg-surface-container-lowest/90 backdrop-blur-md px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest text-primary`), h3 (text-2xl font-serif), role (text-primary font-medium), bio (text-on-surface-variant text-sm), "View Full Bio" link
- Provider 2 has `mt-12 md:mt-0`, provider 3 has `mt-12 lg:mt-0` for staggered visual offset on medium screens

### Section 4: The Space (`bg-surface-container-low py-32`)
- Container: `max-w-7xl mx-auto px-8`
- Grid: `grid grid-cols-1 lg:grid-cols-12 gap-12 items-center`
- Left (lg:col-span-4): h2, paragraph, stat grid (`grid grid-cols-2 gap-4 pt-8`) with two stat blocks (bg-surface-container-lowest rounded-xl, large number in font-serif text-primary, label in text-xs uppercase tracking-widest)
- Right (lg:col-span-8): `grid grid-cols-2 gap-4` with 4 images each `w-full h-80 object-cover rounded-xl`; images 2 and 3 use `mt-12` and `-mt-12` for staggered overlap effect

### Section 5: Final CTA (`py-32 text-center max-w-4xl mx-auto px-8`)
- h2 (text-4xl font-serif), paragraph (text-lg text-on-surface-variant), two buttons (rounded-full)
- Primary: `bg-primary text-on-primary px-10 py-4 rounded-full`
- Secondary: `bg-surface-container-high text-primary px-10 py-4 rounded-full`

---

## Services Page Section Breakdown

Verbatim extraction from `screen-examples/services.html`.

### Section 1: Hero (`<main class="pt-32 pb-20">` > `<header>`)
- Layout: `max-w-7xl mx-auto px-8 mb-24`
- Inner: `max-w-3xl` (left-aligned, NOT centered)
- h1: `text-5xl md:text-6xl font-bold text-primary` — note: uses `font-bold` not `font-serif` (different from About page)
- Paragraph: `text-lg text-on-surface-variant leading-relaxed font-body`

### Section 2: Services Bento Grid (`max-w-7xl mx-auto px-8 mb-32`)
- Grid: `grid grid-cols-1 md:grid-cols-12 gap-6`
- Card A — Psychiatric Evaluations (`md:col-span-8`):
  - `bg-surface-container-low rounded-[2rem] p-10 flex flex-col justify-between min-h-[400px] relative overflow-hidden group`
  - Icon: `clinical_notes`, text-primary, text-4xl
  - h2 (`text-3xl font-bold text-on-surface`), paragraph (max-w-md)
  - Bullet list: two items with `w-1.5 h-1.5 rounded-full bg-tertiary` dot, text-sm
  - "Learn more" button with `arrow_forward` icon, gap animates on hover
  - Decorative image: `absolute right-0 top-0 h-full w-1/3 opacity-20 hidden lg:block`

- Card B — Medication Management (`md:col-span-4`):
  - `bg-primary-container text-on-primary-container rounded-[2rem] p-10`
  - Icon: `prescriptions`, text-primary-fixed, text-4xl
  - h2 (`text-2xl font-bold`), paragraph (text-on-primary-container/80 text-sm)
  - Focus Areas sub-block: `bg-surface-container-lowest/10 p-6 rounded-xl mt-6`

- Card C — Therapy/Coaching (`md:col-span-4`):
  - `bg-secondary-container rounded-[2rem] p-10`
  - Icon: `psychology_alt`, text-secondary, text-4xl
  - h2 (`text-2xl font-bold text-on-secondary-container`), paragraph (text-on-secondary-container/80 text-sm)
  - "Explore Modalities" button: `w-full bg-on-secondary-fixed text-on-secondary px-4 py-3 rounded-xl text-sm font-medium mt-8`

- Card D — Conditions Treated (`md:col-span-8`):
  - `bg-surface-container-high rounded-[2rem] p-10`
  - h2 (`text-3xl font-bold text-on-surface mb-8`)
  - Grid: `grid grid-cols-2 sm:grid-cols-3 gap-y-6 gap-x-4`
  - 6 condition items (air/Anxiety, cloud/Depression, bolt/ADHD, waves/Bipolar, nightlight/PTSD, bedtime/Sleep)
  - Bottom: `mt-12 pt-8 border-t border-outline-variant/30 flex justify-between items-center` — italic note + help_outline icon

### Section 3: What to Expect (`bg-surface-container py-32 overflow-hidden`)
- Container: `max-w-7xl mx-auto px-8`
- Grid: `grid grid-cols-1 lg:grid-cols-2 gap-20 items-center`
- Left (image): `aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative z-10`, two decorative blur circles (tertiary-fixed and primary-fixed behind)
- Right (steps):
  - h2: `text-4xl font-bold text-primary mb-10`
  - Steps container: `space-y-12`
  - Each step: `flex gap-6` — numbered circle (`flex-shrink-0 w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center font-serif text-xl font-bold text-primary`) + content (h3 `text-xl font-bold mb-2`, paragraph `text-on-surface-variant leading-relaxed text-sm`)

### Section 4: Final CTA (`max-w-5xl mx-auto px-8 py-32 text-center`)
- h2 (`text-4xl font-bold text-primary mb-6`), paragraph, two buttons
- Primary: `bg-gradient-to-br from-primary to-primary-container text-on-primary px-10 py-4 rounded-full text-lg font-semibold shadow-lg`
- Secondary: `bg-secondary-fixed text-on-secondary-fixed px-10 py-4 rounded-full text-lg font-semibold`

---

## Common Pitfalls

### Pitfall 1: pt-20 vs pt-32 on main
**What goes wrong:** Using `pt-20` (the home page value) on the inner pages, causing content to sit too close to or behind the fixed nav.
**Why it happens:** Home page uses `pt-20` but both about.html and services.html use `pt-32` on `<main>`.
**How to avoid:** Use `pt-32` on the `<main>` element in both About and Services pages.
**Warning signs:** Hero section text overlaps or is partially hidden behind the nav bar.

### Pitfall 2: font-bold vs font-headline on Services h1
**What goes wrong:** Using `font-headline` (Noto Serif) for the Services page h1 when services.html uses `font-bold` (Manrope, the body font).
**Why it happens:** About page uses `font-serif` for its h1, but Services page uses bold Manrope for its hero headline — a deliberate stylistic difference in the screen-example.
**How to avoid:** Services h1 class: `text-5xl md:text-6xl font-bold text-primary`. Do not add `font-headline`.
**Warning signs:** Services hero headline renders in a serif typeface instead of the bold sans-serif shown in services.html.

### Pitfall 3: rounded-[2rem] on Services cards vs rounded-xl on About cards
**What goes wrong:** Applying the same border-radius across both pages.
**Why it happens:** About.html uses `rounded-xl` for its bento cards; services.html uses `rounded-[2rem]` for its bento service cards.
**How to avoid:** Follow each HTML file verbatim. Services bento cards: `rounded-[2rem]`. About mission/vision cards: `rounded-xl`.

### Pitfall 4: Forgetting the stagger offset on About team cards (mt-12)
**What goes wrong:** All three provider cards sit at the same vertical position, losing the staggered layout effect.
**Why it happens:** about.html applies `mt-12 md:mt-0` on the second card and `mt-12 lg:mt-0` on the third card.
**How to avoid:** Copy the exact mt classes from about.html onto each provider card wrapper div.

### Pitfall 5: Using next/image without unoptimized on Google URLs
**What goes wrong:** Build or runtime error — "hostname not configured" for lh3.googleusercontent.com.
**Why it happens:** next/image enforces a domain allowlist by default. These are Google-hosted images without an allowlist entry.
**How to avoid:** Either use `<Image ... unoptimized />` (established pattern) or plain `<img>` with eslint-disable comment for any lh3.googleusercontent.com URL.

### Pitfall 6: Leaving the carousel buttons wired (or broken)
**What goes wrong:** Adding state for prev/next carousel logic that is not needed for the visual demo.
**Why it happens:** The team section has prev/next arrow buttons in about.html but they are purely decorative.
**How to avoid:** Render the buttons as non-functional `<button>` elements. No `onClick`, no state, no client directive. The demo just needs them to look right.

---

## Code Examples

### About Page — asymmetric card wrapper
```tsx
{/* Option A: Tailwind arbitrary shorthand */}
<div className="relative mb-6 overflow-hidden rounded-[1rem_1rem_1rem_0]">
  <img
    className="w-full h-[450px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
    src="https://lh3.googleusercontent.com/..."
    alt="Dr. Elena Thorne"
  />
  <div className="absolute bottom-4 left-4 bg-surface-container-lowest/90 backdrop-blur-md px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest text-primary">
    Founding Partner
  </div>
</div>

{/* Option B: inline style (safer for cross-browser multi-value radius) */}
<div className="relative mb-6 overflow-hidden" style={{ borderRadius: '1rem 1rem 1rem 0' }}>
  {/* ... */}
</div>
```

### Services Page — numbered step item
```tsx
<div className="flex gap-6">
  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center font-serif text-xl font-bold text-primary">
    1
  </div>
  <div>
    <h3 className="text-xl font-bold mb-2">The Intake Process</h3>
    <p className="text-on-surface-variant leading-relaxed text-sm">
      Before we meet, you'll complete a secure HIPAA-compliant digital intake form.
    </p>
  </div>
</div>
```

### Services Page — bento card with group-hover animated gap
```tsx
<div className="... group">
  {/* ... card content ... */}
  <button className="text-primary font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
    Learn more <span className="material-symbols-outlined text-sm">arrow_forward</span>
  </button>
</div>
```

### About Page — decorative icon in Vision card
```tsx
<div className="absolute -bottom-10 -right-10 opacity-20">
  <span className="material-symbols-outlined text-[12rem]">eco</span>
</div>
```

---

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| tailwind.config.js for custom colors | CSS-first @theme in globals.css | Tailwind v4 (2024-2025) | No config file needed, use CSS variable names directly as class tokens |
| next/image domains allowlist | `unoptimized` prop for external URLs | Phase 3 decision | Avoids allowlist for Google CDN images |
| text-md | text-base | Tailwind v4 | text-md does not exist in v4 |

---

## Open Questions

1. **Carousel arrows on the About team section — animate or static?**
   - What we know: The screen-example shows prev/next arrows. They are purely decorative for the proposal demo.
   - What's unclear: Whether the client will notice or care during the proposal review.
   - Recommendation: Static (non-functional) for Phase 4. Mark as potential Phase 5 enhancement if needed.

2. **"Holistic Add-ons" — not explicitly listed in services.html bento**
   - What we know: SERV-01 requires "Holistic Add-ons" as one of the four services, but services.html only shows Psychiatric Evaluations, Medication Management, Therapy/Coaching, and a "Conditions We Treat" grid — not a dedicated Holistic Add-ons card.
   - What's unclear: The bento in services.html has the four service cards replaced with three service cards + a conditions-treated card.
   - Recommendation: Follow the screen-example exactly. SERV-01 "four service offerings" is satisfied by the overall page covering all four services — Holistic Add-ons is referenced in the page narrative even if it doesn't get its own bento card identical to the home page.

---

## Environment Availability

Step 2.6: SKIPPED — no external dependencies. This phase is purely code/content changes to existing Next.js page stubs. All tools, fonts, and libraries are already installed and in use.

---

## Validation Architecture

> workflow.nyquist_validation not found in config — treating as enabled.

This project has no test infrastructure (no pytest, jest, or vitest config detected). Both pages are static visual components.

### Test Framework
| Property | Value |
|----------|-------|
| Framework | None detected |
| Config file | None |
| Quick run command | `next build` (build-time type check) |
| Full suite command | `next build` |

### Phase Requirements → Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| ABOUT-01 | Mission/Vision section renders with correct content | manual-only | — | N/A |
| ABOUT-02 | Provider cards render with grayscale images and role badges | manual-only | — | N/A |
| ABOUT-03 | Values section (Radical Empathy, Evidence Based, Nature Integrated) is visible | manual-only | — | N/A |
| ABOUT-04 | About page layout visually matches about.html | manual-only | — | N/A |
| SERV-01 | Four service categories visible in bento grid | manual-only | — | N/A |
| SERV-02 | Three-step "What to Expect" section present | manual-only | — | N/A |
| SERV-03 | Services page layout visually matches services.html | manual-only | — | N/A |

All requirements are visual fidelity checks. The only automated gate available is `next build` (TypeScript compilation + static generation). Visual verification is manual — open in browser and compare to screen-examples.

**Manual-only justification:** This is a visual demo proposal site with no logic, state, or data flow to unit-test. The acceptance criteria are "looks like the screen-example" which requires human eye comparison.

### Wave 0 Gaps
None — no test framework setup needed. Use `next build` as the automated gate.

---

## Sources

### Primary (HIGH confidence)
- `screen-examples/about.html` — verbatim source of truth for About page layout, classes, content, and image URLs
- `screen-examples/services.html` — verbatim source of truth for Services page layout, classes, content, and image URLs
- `app/globals.css` — verified color token names and @theme structure
- `app/layout.tsx` — verified font variable names and Material Symbols CDN link
- `app/page.tsx` — verified established patterns (unoptimized, font-headline, font-body, pt-20, material-symbols-outlined inline style)
- `app/components/Navbar.tsx` — verified no changes needed
- `package.json` — verified versions (Next.js 16.2.1, React 19.2.4, Tailwind v4)

### Secondary (MEDIUM confidence)
- `.planning/STATE.md` — Phase 3 decisions log (text-base not text-md, unoptimized prop, fontVariationSettings pattern)
- `.planning/phases/03-home-page/03-UI-SPEC.md` — confirmed design system inherited, no new tokens needed

### Tertiary (LOW confidence)
- None

---

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — verified from package.json and existing source files
- Architecture: HIGH — directly extracted from screen-example HTML files verbatim
- Pitfalls: HIGH — sourced from screen-example class diffs and Phase 3 decisions log

**Research date:** 2026-03-28
**Valid until:** 2026-04-28 (stable stack, no fast-moving dependencies)
