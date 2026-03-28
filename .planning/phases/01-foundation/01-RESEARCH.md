# Phase 1: Foundation - Research

**Researched:** 2026-03-28
**Domain:** Next.js 16 App Router + Tailwind CSS v4 + Google Fonts + Material Symbols
**Confidence:** HIGH

---

## Project Constraints (from CLAUDE.md)

- Never use the color purple in any design element — hex, named color, Tailwind class, or CSS variable. Hard constraint.
- Commit continuously throughout implementation.
- Always check if a Docker container is running instead of running standalone. (No containers are running for this project — see Environment Availability.)
- Verifications should only surface things you are certain you need a human to verify.
- Do not lie or invent data.

---

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| SETUP-01 | Next.js project initialized with App Router and Tailwind CSS | create-next-app scaffolds both; App Router is default in Next.js 16 |
| SETUP-02 | Tailwind config includes full MD3 color palette from screen-examples | All 36 color tokens extracted verbatim in UI-SPEC; maps to `@theme` block in globals.css |
| SETUP-03 | Google Fonts loaded (Noto Serif + Manrope) | next/font/google self-hosts fonts; specific weights documented in UI-SPEC |
| SETUP-04 | Material Symbols Outlined icons integrated | next/font does NOT support icon fonts; must use `<link>` tag in layout.tsx metadata |
| DESIGN-01 | Warm cream background (#fcf9f4) applied globally | CSS body rule in globals.css; also set as Tailwind `background` token |
| DESIGN-02 | Earthy color palette — no purple | Color tokens in UI-SPEC are fully specified; audit needed on every token value |
| DESIGN-03 | Typography hierarchy (Noto Serif headlines, Manrope body) | Implemented via next/font variables + Tailwind `@theme` fontFamily tokens |
</phase_requirements>

---

## Summary

This phase creates the Next.js project from scratch and wires in the complete design system. The key technical challenge is that the project was designed using Tailwind's CDN script in plain HTML, but must be rebuilt for Next.js 16 with Tailwind CSS v4 (the current latest). Tailwind v4 uses a CSS-first configuration model (`@theme` directive in globals.css) instead of `tailwind.config.ts`. This is a significant shift from v3 and the planner must account for it.

The font strategy uses `next/font/google` (self-hosted, zero layout shift) for Noto Serif and Manrope. Material Symbols is an icon font, not a text font, and `next/font` cannot load it. The correct approach is a raw `<link>` tag added via Next.js metadata in `layout.tsx`.

Port 3000 is occupied by an unrelated Docker container (`servy-api`). The Next.js dev server will auto-increment to port 3001. This is expected behavior and not a blocker, but the planner should document it.

**Primary recommendation:** Use `create-next-app` with `--tailwind --app --typescript --no-src-dir` flags, then replace the generated Tailwind v4 config (in globals.css) with the full MD3 `@theme` block from the UI-SPEC. Add fonts via `next/font/google` with CSS variable strategy so Tailwind can reference them.

---

## Standard Stack

### Core

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| next | 16.2.1 | React framework, App Router, Turbopack | Current latest; Vercel-native |
| react | 19.x | UI runtime | Next.js 16 peer dep |
| react-dom | 19.x | DOM renderer | Next.js 16 peer dep |
| tailwindcss | 4.2.2 | Utility CSS, design tokens | Current latest; `create-next-app` default |
| @tailwindcss/postcss | (bundled with tailwindcss) | Next.js PostCSS integration for v4 | Required for Tailwind v4 in Next.js |
| postcss | 8.x | CSS processing pipeline | Required by @tailwindcss/postcss |
| typescript | 5.x | Type safety | create-next-app default |

### Supporting

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| material-symbols (npm) | 0.43.0 | Self-hosted icon font alternative | Only if CDN link approach is not acceptable for Vercel |

**Note on material-symbols npm package:** The Google Fonts CDN `<link>` approach is simpler and preferred for this phase. The npm package is a fallback if CSP or offline requirements arise. Neither is required — document both options in the plan.

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| next/font/google | Raw `<link>` tag for text fonts | next/font self-hosts = faster, no layout shift, no Google tracking. Use next/font. |
| @theme in globals.css | tailwind.config.ts with extend.colors | v4 supports both BUT JavaScript config requires explicit `@config` directive. CSS-first is simpler and the v4-native approach. |
| create-next-app scaffold | Manual setup | create-next-app creates correct postcss.config.mjs for v4 automatically. Use it. |

**Installation:**
```bash
npx create-next-app@latest mho-proposal --typescript --tailwind --app --no-src-dir --eslint --turbopack --import-alias "@/*"
```

Note: Run this from `/home/doctor/proposals/MHO/` — the scaffold creates a subdirectory. Code lives at `/home/doctor/proposals/MHO/mho-proposal/`.

**Version verification (confirmed 2026-03-28):**
- next: 16.2.1 (verified: `npm view next version`)
- tailwindcss: 4.2.2 (verified: `npm view tailwindcss version`)
- postcss: 8.5.8 (verified: `npm view postcss version`)
- material-symbols: 0.43.0 (verified: `npm view material-symbols version`)

---

## Architecture Patterns

### Recommended Project Structure

```
mho-proposal/
├── app/
│   ├── layout.tsx          # Root layout — fonts, <link> tags, global metadata
│   ├── page.tsx            # Smoke test page (Phase 1 deliverable)
│   └── globals.css         # @import "tailwindcss" + @theme block + body defaults
├── components/             # Empty in Phase 1; built in Phase 2+
├── public/                 # Static assets
├── tailwind.config.ts      # NOT USED in v4 — config lives in globals.css
├── postcss.config.mjs      # { "@tailwindcss/postcss": {} } — auto-generated
├── tsconfig.json           # Auto-generated
└── package.json
```

Note: `create-next-app` may generate a `tailwind.config.ts`. In Tailwind v4, this file is ignored unless explicitly referenced with `@config` in globals.css. Delete it or leave it empty — it has no effect.

### Pattern 1: Tailwind v4 CSS-First Theme Definition

**What:** All design tokens (colors, fonts, border-radius) defined via `@theme` in globals.css
**When to use:** Always in Tailwind v4 — this is the v4-native approach

```css
/* app/globals.css */
@import "tailwindcss";

@theme {
  /* MD3 Color Tokens */
  --color-background: #fcf9f4;
  --color-surface: #fcf9f4;
  --color-primary: #516051;
  --color-primary-container: #697969;
  --color-secondary: #725a41;
  --color-tertiary: #80503c;
  --color-on-background: #1c1c19;
  --color-on-surface: #1c1c19;
  /* ... all 36 tokens from UI-SPEC ... */

  /* Font families — reference CSS variables set by next/font */
  --font-headline: var(--font-noto-serif), serif;
  --font-body: var(--font-manrope), sans-serif;
  --font-label: var(--font-manrope), sans-serif;

  /* Border Radius */
  --radius-DEFAULT: 0.25rem;
  --radius-lg: 0.5rem;
  --radius-xl: 0.75rem;
  --radius-2xl: 1rem;
  --radius-3xl: 1.5rem;
  --radius-full: 9999px;
}

body {
  font-family: var(--font-manrope), sans-serif;
  background-color: #fcf9f4;
  color: #1c1c19;
}

.material-symbols-outlined {
  font-variation-settings: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24;
}
```

### Pattern 2: next/font/google with CSS Variable Strategy

**What:** Load Google Fonts via next/font, expose as CSS variables, reference in @theme
**When to use:** For all text fonts (Noto Serif, Manrope) — not for icon fonts

```tsx
// app/layout.tsx
import { Noto_Serif, Manrope } from 'next/font/google'

const notoSerif = Noto_Serif({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-noto-serif',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-manrope',
  display: 'swap',
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${notoSerif.variable} ${manrope.variable}`}>
      <head>
        {/* Material Symbols — must be a raw link; next/font cannot load icon fonts */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
```

**Why CSS variables:** The `variable: '--font-noto-serif'` option emits the font class as a CSS custom property. This lets `@theme` in globals.css reference `var(--font-noto-serif)` without hardcoding font names in two places.

### Pattern 3: Smoke Test Component

**What:** `app/page.tsx` that proves all four systems work (fonts, icons, tokens, layout)
**When to use:** Phase 1 only — replaced by real home page in Phase 3

```tsx
// app/page.tsx
export default function SmokeTest() {
  return (
    <main className="min-h-screen bg-background p-12">
      <h1 className="font-headline text-5xl font-bold text-primary italic mb-4">
        Grounded Sanctuary
      </h1>
      <p className="font-body text-base text-on-surface mb-6">
        This body copy uses Manrope 400. Design system tokens are loading correctly.
      </p>
      <div className="flex items-center gap-2 text-tertiary">
        <span className="material-symbols-outlined">favorite</span>
        <span className="font-label text-sm font-semibold tracking-widest uppercase">
          Material Symbols Active
        </span>
      </div>
      <div className="mt-8 px-6 py-4 bg-primary text-on-primary rounded-full inline-block font-label text-sm font-semibold">
        Primary Button Token
      </div>
    </main>
  )
}
```

### Anti-Patterns to Avoid

- **Using `tailwind.config.ts` with `extend.colors` in v4 without `@config` reference:** The file is silently ignored. Colors will not appear. Always use `@theme` in globals.css for v4.
- **Loading Noto Serif with unused weights:** Only load wght 400 and 700, italic 400. Extra weights add latency.
- **Using `<link>` tags for Noto Serif / Manrope:** next/font/google self-hosts the font files on Vercel. External Google Fonts requests add latency and privacy concerns. Use next/font.
- **Using next/font for Material Symbols:** `next/font` only handles text fonts. Icon fonts use ligatures and require a CDN `<link>`. Trying to load it via next/font will fail or produce garbled output.
- **`@tailwind base; @tailwind components; @tailwind utilities;`:** These are Tailwind v3 directives. In v4, use `@import "tailwindcss";` instead.
- **Purple in any token:** The MD3 color set from the screen-examples contains no purple values. Do not add any. Verify by searching for `#[89ab][0-9a-f]{4}` ranges or purple named colors in the final config.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Font self-hosting | Manual WOFF2 download + @font-face | next/font/google | Automatic subsetting, layout shift prevention, Vercel CDN integration |
| CSS variable injection | Manually writing --font-* into :root | next/font's `variable` option | next/font handles the class injection and scoping correctly |
| PostCSS setup for Tailwind v4 | Custom postcss.config.js | @tailwindcss/postcss | v4's PostCSS plugin handles the new import/processing pipeline |
| Color token management | CSS custom properties in :root | Tailwind @theme | @theme generates utility classes automatically from tokens |

**Key insight:** In v4, Tailwind generates utility classes (`bg-primary`, `text-on-surface`, etc.) automatically from `@theme` variables. You do not need to write CSS for each token — only define the token once in `@theme`.

---

## Common Pitfalls

### Pitfall 1: Tailwind v3 vs v4 Config Confusion

**What goes wrong:** Developer runs `create-next-app`, sees a `tailwind.config.ts` file, adds colors to `extend.colors`, and none of the custom color classes work.
**Why it happens:** In Tailwind v4, `tailwind.config.ts` is not auto-detected. The file must be explicitly loaded with `@config "../../tailwind.config.ts"` in globals.css. Without that directive, the file is ignored.
**How to avoid:** Define all colors in `@theme` inside globals.css. Delete or ignore the generated `tailwind.config.ts`.
**Warning signs:** Custom color classes like `bg-primary` are not applied even though the token is defined. No error is shown.

### Pitfall 2: Hyphenated Color Token Classes Conflict with Tailwind Internals

**What goes wrong:** Tokens named `on-surface`, `surface-container-high`, etc. use hyphens that match Tailwind's own naming patterns, potentially causing collisions.
**Why it happens:** Tailwind v4 prefixes CSS variables with `--color-` before the name. So `--color-on-surface` becomes `text-on-surface`, `bg-on-surface`. These are safe names — no collision with built-in Tailwind utilities.
**How to avoid:** Use the exact token names from UI-SPEC verbatim. Do not abbreviate or alter them.
**Warning signs:** Color appears different from expected; check if a Tailwind default is overriding.

### Pitfall 3: Material Symbols Missing font-variation-settings

**What goes wrong:** Icons render as text strings ("favorite", "home") instead of glyphs.
**Why it happens:** Material Symbols uses ligature rendering — the browser renders "favorite" → icon glyph. This requires `font-family: 'Material Symbols Outlined'` on the element AND the CDN stylesheet to have loaded.
**How to avoid:** Apply `.material-symbols-outlined` class to icon `<span>` elements. Ensure the `<link>` is in `<head>`. Set font-variation-settings in globals.css via the `.material-symbols-outlined` class.
**Warning signs:** Icon span shows raw text. Check: (1) is the link tag present in page source? (2) does the span have the correct class?

### Pitfall 4: next/font Variable Not Reaching @theme

**What goes wrong:** Font family tokens (`font-headline`) work in className but the actual font is not Noto Serif.
**Why it happens:** next/font injects the CSS variable on the `<html>` element via className. If `className` is not set on `<html>`, the `--font-noto-serif` variable is never defined, so `var(--font-noto-serif)` in `@theme` resolves to nothing.
**How to avoid:** Ensure both font variables are in the `className` of `<html>` in root layout: `className={`${notoSerif.variable} ${manrope.variable}`}`.
**Warning signs:** Font fallback (sans-serif or serif) renders instead of Noto Serif or Manrope. Inspect `<html>` element in browser DevTools — the CSS variable should appear there.

### Pitfall 5: Port 3000 Occupied

**What goes wrong:** `npm run dev` binds to port 3000, which is already in use by the `servy-api` Docker container.
**Why it happens:** servy-api Docker container is running on port 3000 (confirmed in environment check).
**How to avoid:** Next.js dev server auto-detects the conflict and uses port 3001. No configuration change needed. Visit `http://localhost:3001` instead of 3000.
**Warning signs:** None — Next.js logs the actual port in the terminal. Just read the output.

---

## Code Examples

### Full @theme block for globals.css

```css
/* Source: UI-SPEC.md color table — all 36 MD3 tokens */
@import "tailwindcss";

@theme {
  /* Dominant surfaces */
  --color-background: #fcf9f4;
  --color-surface: #fcf9f4;
  --color-surface-bright: #fcf9f4;
  --color-surface-dim: #dcdad5;
  --color-surface-container-lowest: #ffffff;
  --color-surface-container-low: #f6f3ee;
  --color-surface-container: #f0ede8;
  --color-surface-container-high: #ebe8e3;
  --color-surface-container-highest: #e5e2dd;
  --color-surface-variant: #e5e2dd;
  --color-surface-tint: #536253;

  /* Primary — sage green */
  --color-primary: #516051;
  --color-primary-container: #697969;
  --color-primary-fixed: #d6e7d4;
  --color-primary-fixed-dim: #bacbb8;
  --color-inverse-primary: #bacbb8;
  --color-on-primary: #ffffff;
  --color-on-primary-container: #f7fff3;
  --color-on-primary-fixed: #111f13;
  --color-on-primary-fixed-variant: #3c4a3c;

  /* Secondary — warm brown */
  --color-secondary: #725a41;
  --color-secondary-container: #ffdcbd;
  --color-secondary-fixed: #ffdcbd;
  --color-secondary-fixed-dim: #e1c1a2;
  --color-on-secondary: #ffffff;
  --color-on-secondary-container: #796046;
  --color-on-secondary-fixed: #291805;
  --color-on-secondary-fixed-variant: #59422b;

  /* Tertiary — clay */
  --color-tertiary: #80503c;
  --color-tertiary-container: #9c6853;
  --color-tertiary-fixed: #ffdbce;
  --color-tertiary-fixed-dim: #f8b89f;
  --color-on-tertiary: #ffffff;
  --color-on-tertiary-container: #fffbff;
  --color-on-tertiary-fixed: #331104;
  --color-on-tertiary-fixed-variant: #683b29;

  /* Text on surfaces */
  --color-on-background: #1c1c19;
  --color-on-surface: #1c1c19;
  --color-on-surface-variant: #434842;
  --color-inverse-surface: #31302d;
  --color-inverse-on-surface: #f3f0eb;

  /* Outline */
  --color-outline: #747872;
  --color-outline-variant: #c4c8c0;

  /* Error / destructive */
  --color-error: #ba1a1a;
  --color-error-container: #ffdad6;
  --color-on-error: #ffffff;
  --color-on-error-container: #93000a;

  /* Font families — variables set by next/font on <html> */
  --font-headline: var(--font-noto-serif), serif;
  --font-body: var(--font-manrope), sans-serif;
  --font-label: var(--font-manrope), sans-serif;

  /* Border radius */
  --radius-DEFAULT: 0.25rem;
  --radius-lg: 0.5rem;
  --radius-xl: 0.75rem;
  --radius-2xl: 1rem;
  --radius-3xl: 1.5rem;
  --radius-full: 9999px;
}

body {
  font-family: var(--font-manrope), sans-serif;
  background-color: #fcf9f4;
  color: #1c1c19;
}

.material-symbols-outlined {
  font-variation-settings: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24;
}
```

### layout.tsx with fonts and Material Symbols

```tsx
// Source: Next.js 16 official docs + next/font/google API
import type { Metadata } from 'next'
import { Noto_Serif, Manrope } from 'next/font/google'
import './globals.css'

const notoSerif = Noto_Serif({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-noto-serif',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Grounded Sanctuary | Compassionate Psychiatric Care',
  description: 'Warm, holistic psychiatric and therapy services.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${notoSerif.variable} ${manrope.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
```

---

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `tailwind.config.ts` + `extend.colors` | `@theme { --color-* }` in globals.css | Tailwind v4 (2025) | Planner must NOT specify a tailwind.config.ts as the source of tokens |
| `@tailwind base; @tailwind utilities;` | `@import "tailwindcss";` | Tailwind v4 | Different import syntax in globals.css |
| `tailwindcss` + `autoprefixer` in postcss | `@tailwindcss/postcss` | Tailwind v4 | postcss.config.mjs structure changes |
| Google Fonts `<link>` in `<head>` | next/font/google self-hosting | Next.js 13+ | Faster, no FOUT, no external Google request |
| `pages/` directory | `app/` directory | Next.js 13+ | App Router is default in Next.js 16 |

**Deprecated/outdated:**
- `postcss.config.js` with `tailwindcss: {}` + `autoprefixer: {}`: Replaced by `@tailwindcss/postcss` in v4. The old format will not process v4 `@theme` directives.
- `@tailwind base; @tailwind components; @tailwind utilities;`: Removed in v4. Use `@import "tailwindcss";`.

---

## Open Questions

1. **Does create-next-app still generate a tailwind.config.ts in 2026?**
   - What we know: create-next-app generates some config files automatically; in Tailwind v4 the JS config is not auto-detected.
   - What's unclear: Whether the generated template has already been updated to use globals.css `@theme` only, or still scaffolds a v3-style tailwind.config.ts.
   - Recommendation: After scaffold, check whether tailwind.config.ts exists. If it does, verify whether it's empty or has stub content. Either way, the @theme approach in globals.css is authoritative.

2. **Material Symbols CDN in Vercel preview environment**
   - What we know: Vercel previews have internet access; the Google Fonts CDN link should work.
   - What's unclear: CSP headers — if Vercel adds default CSP headers, the external Google Fonts request may be blocked.
   - Recommendation: Test icon rendering in first Vercel preview (Phase 5). If blocked, switch to `material-symbols` npm package (v0.43.0).

---

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | Next.js 16 (requires >= 20.9.0) | Yes | 22.18.0 | — |
| npm | Package installation | Yes | 11.5.2 | — |
| next (global/npx) | Scaffold via create-next-app | Yes (npx) | 16.2.1 | — |
| Port 3000 | Dev server default | Occupied by servy-api Docker | — | Port 3001 (auto) |
| Docker containers for this project | None required | N/A | N/A | — |
| Google Fonts CDN | Material Symbols icon font | Yes (internet available) | — | material-symbols npm v0.43.0 |

**Missing dependencies with no fallback:** None — all dependencies are available.

**Missing dependencies with fallback:**
- Port 3000 is occupied. Next.js dev server automatically increments to 3001. No action required from the developer.

**Docker note (per CLAUDE.md):** Running Docker containers are for unrelated projects (confluence-sniper, servy, lumensouls, n8n). No Docker container exists or is needed for this Next.js project. Development runs as a standard Node.js process.

---

## Validation Architecture

> nyquist_validation is enabled (config.json: `"nyquist_validation": true`).

### Test Framework

| Property | Value |
|----------|-------|
| Framework | None yet — this is a greenfield project. Jest or Playwright would be installed in a future phase. |
| Config file | None — to be created if needed |
| Quick run command | `npm run dev` + manual browser check (smoke test) |
| Full suite command | N/A for Phase 1 |

### Phase Requirements → Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| SETUP-01 | `next dev` boots without errors | smoke | `npm run dev` (manual check, exits 0) | Wave 0 — created during scaffold |
| SETUP-02 | Tailwind tokens render (cream bg, sage button) | smoke/visual | Browser DevTools inspect on smoke test page | Manual |
| SETUP-03 | Noto Serif and Manrope render in browser | smoke/visual | Browser font panel check | Manual |
| SETUP-04 | Material Symbols icon renders as glyph | smoke/visual | Browser visual check of smoke test page | Manual |
| DESIGN-01 | `#fcf9f4` appears as body background | smoke | DevTools → computed style → background-color | Manual |
| DESIGN-02 | No purple values in Tailwind token output | static | `grep -i "purple\|#[89ab][5-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f]" app/globals.css` | Can be automated |
| DESIGN-03 | Font family tokens in use on h1 and p elements | smoke | Browser DevTools font inspector | Manual |

### Sampling Rate

- **Per task commit:** Run `npm run dev` and visually confirm the smoke test page renders correctly.
- **Per wave merge:** Full smoke test — verify all four elements (Noto Serif headline, Manrope body, icon glyph, primary-colored element) appear correctly.
- **Phase gate:** Smoke test page passes visual check before moving to Phase 2.

### Wave 0 Gaps

- [ ] No test files exist yet — this is a greenfield project. No automated test framework is required for Phase 1 (smoke tests are visual). Framework setup is deferred to a future phase.
- [ ] `app/globals.css` — created during scaffold (check that v4 `@import "tailwindcss"` is present, not v3 directives)
- [ ] `app/layout.tsx` — created during scaffold (must be extended with fonts and Material Symbols link)
- [ ] `app/page.tsx` — created during scaffold (must be replaced with smoke test component)

---

## Sources

### Primary (HIGH confidence)

- Next.js official docs (https://nextjs.org/docs/app/getting-started/installation) — App Router setup, create-next-app flags, version 16.2.1
- Next.js official docs (https://nextjs.org/docs/app/getting-started/fonts) — next/font/google API, CSS variable strategy
- Tailwind CSS official docs (https://tailwindcss.com/docs/upgrade-guide) — v3 vs v4 differences, @theme directive, breaking changes
- Tailwind CSS official docs (https://tailwindcss.com/docs/installation/using-postcss) — @tailwindcss/postcss for Next.js
- Tailwind CSS official docs (https://tailwindcss.com/docs/customizing-colors) — @theme color token syntax, hyphenated names
- Google Fonts Material Symbols docs (https://developers.google.com/fonts/docs/material_symbols) — CDN link format, font-variation-settings axes
- npm registry (confirmed 2026-03-28): next@16.2.1, tailwindcss@4.2.2, material-symbols@0.43.0, postcss@8.5.8

### Secondary (MEDIUM confidence)

- create-next-app CLI reference (https://nextjs.org/docs/app/api-reference/cli/create-next-app) — available flags verified; exact Tailwind version scaffolded depends on current npm latest at time of run

### Tertiary (LOW confidence)

- WebSearch results on Material Symbols + Next.js integration: multiple community sources agree that `<link>` tag approach in layout.tsx head is the correct method since next/font does not support icon fonts. Not verified against an official Next.js statement, but consistent across sources.

---

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — verified against npm registry and official docs on 2026-03-28
- Architecture: HIGH — Tailwind v4 @theme pattern verified against official upgrade guide; next/font pattern verified against Next.js 16 official docs
- Pitfalls: HIGH (Tailwind v3/v4 config confusion verified); MEDIUM (Material Symbols CSP — theoretical, not confirmed)

**Research date:** 2026-03-28
**Valid until:** 2026-04-28 (30 days — Next.js and Tailwind are active but stable at these versions)
