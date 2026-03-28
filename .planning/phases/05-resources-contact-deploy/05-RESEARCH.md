# Phase 5: Resources, Contact & Deploy - Research

**Researched:** 2026-03-28
**Domain:** Next.js 16 / React 19 page implementation + Vercel deployment
**Confidence:** HIGH

---

## Summary

Phase 5 closes out the site by filling in the two remaining stub pages (Resources and Contact) and shipping everything to Vercel. Both pages already exist as placeholder files at `app/resources/page.tsx` and `app/contact/page.tsx`. The visual designs are fully specified in `screen-examples/resources.html` and `screen-examples/contact.html`.

The Resources page requires: a bento-grid blog/articles placeholder section, an expandable FAQ accordion built with `'use client'` state, and a visible 988 Crisis Lifeline link. The Contact page requires: a visual inquiry form (display-only, no server submission), an office details sidebar, and office hours. Both pages must use the established design system (sage-green/warm-brown palette, Noto Serif + Manrope fonts, Material Symbols icons, Tailwind v4 via `@theme`).

Deployment requires creating a GitHub repository named `mho-proposal`, pushing the existing git history, and connecting it to Vercel. The Vercel CLI (v50.25.3) and GitHub CLI (authenticated as fmillanjs) are both installed and ready. The project builds cleanly today — all 5 routes produce static output.

**Primary recommendation:** Implement pages as Server Components by default; extract only the FAQ accordion and any interactive element into a `'use client'` component. Push to GitHub first, then deploy via `vercel --prod` or Vercel dashboard import.

---

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| RES-01 | Resources page: expandable FAQ section | Use `'use client'` with `useState` to toggle open/closed state per item; pattern verified from Next.js 16 docs |
| RES-02 | Resources page: blog/articles placeholder section | Bento-grid static cards matching `screen-examples/resources.html`; no real data required |
| RES-03 | Resources page: visible 988 Crisis Lifeline link | `<a href="tel:988">` visible in page body; already present in Footer but must appear in-page per requirement |
| RES-04 | Resources page: overall layout matching design | Full-page implementation from HTML screen example; hero, bento grid, FAQ, CTA |
| CONT-01 | Contact page: visual inquiry form (no submission) | Static `<form>` element with styled inputs; no Server Action required since submission is not required |
| CONT-02 | Contact page: office location display | Address card in sidebar using Material Symbols `location_on` icon; matches `screen-examples/contact.html` |
| CONT-03 | Contact page: office hours display | Hours table/list in sidebar using Material Symbols `schedule` icon |
| CONT-04 | Contact page: 988 Crisis Lifeline banner | Prominent `secondary-container` banner at top of main content with `<a href="tel:988">` |
| SETUP-05 | GitHub repo `mho-proposal` exists and code is pushed | `gh repo create fmillanjs/mho-proposal --public` then `git push -u origin main`; gh CLI authenticated |
| SETUP-06 | Site live at a Vercel URL, all five pages load without errors | `vercel --prod` from project root; build already passes, all 5 routes static |
</phase_requirements>

---

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Next.js | 16.2.1 | App Router, static export | Already installed; verified build passes |
| React | 19.2.4 | UI rendering, useState for accordion | Already installed |
| Tailwind CSS | v4 (`@tailwindcss/postcss`) | Utility styling via `@theme` CSS variables | Already configured in `globals.css` |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| next/font/google | (bundled with Next 16) | Noto Serif + Manrope | Already configured in `layout.tsx` |
| Material Symbols Outlined | (Google Fonts CDN) | Icons (`expand_more`, `location_on`, `schedule`, `emergency_home`) | Already loaded in `layout.tsx` via `<link>` |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Manual `useState` accordion | Headless UI Disclosure | Overkill; no new deps needed for 4 FAQ items |
| Vercel CLI deploy | Vercel dashboard git import | Dashboard import is fine too; CLI is already installed and faster |

**Installation:** No new packages needed — stack is complete.

---

## Architecture Patterns

### Existing Project Structure
```
app/
├── layout.tsx           # Root layout — Navbar + Footer, font vars, Material Symbols link
├── globals.css          # Tailwind v4 @theme with full color tokens
├── page.tsx             # Home (complete)
├── about/page.tsx       # About (complete)
├── services/page.tsx    # Services (complete)
├── resources/page.tsx   # STUB — replace in this phase
├── contact/page.tsx     # STUB — replace in this phase
└── components/
    ├── Navbar.tsx        # 'use client' — active link detection, mobile menu
    └── Footer.tsx        # Server component — static footer
```

### Pattern 1: Server Component Page with Extracted Client Island
**What:** Page file is a Server Component (no directive). Interactive sub-sections are extracted to a separate `'use client'` component file.
**When to use:** When one or more sections need `useState`/`useEffect` but the majority of the page is static.
**Example (Resources FAQ):**
```tsx
// app/resources/FaqAccordion.tsx
'use client'
import { useState } from 'react'

const faqs = [
  { q: 'Do you accept insurance?', a: 'We are currently in-network...' },
  // ...
]

export default function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div className="space-y-4">
      {faqs.map((item, i) => (
        <div key={i} className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm">
          <button
            className="flex items-center justify-between w-full p-6 hover:bg-surface-container transition-colors"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className="font-bold text-lg">{item.q}</span>
            <span className={`material-symbols-outlined text-primary transition-transform ${open === i ? 'rotate-180' : ''}`}>
              expand_more
            </span>
          </button>
          {open === i && (
            <div className="px-6 pb-6 text-on-surface-variant leading-relaxed text-sm">
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
```
```tsx
// app/resources/page.tsx  (Server Component — no 'use client')
import FaqAccordion from './FaqAccordion'

export default function ResourcesPage() {
  return (
    <main className="pt-32 pb-20">
      {/* ... static sections ... */}
      <section className="bg-surface-container-low py-32 rounded-[3rem]">
        <div className="max-w-4xl mx-auto px-8">
          <FaqAccordion />
        </div>
      </section>
    </main>
  )
}
```
Source: Next.js 16 docs `01-app/03-api-reference/01-directives/use-client.md` — confirmed pattern for mixing Server/Client components.

### Pattern 2: Static Visual Form (No Server Action)
**What:** A `<form>` rendered for display. No `action` attribute or `onSubmit` handler. Inputs are styled with Tailwind but not wired.
**When to use:** Demo sites where form submission is not required.
```tsx
// app/contact/page.tsx — no 'use client' needed
<form className="space-y-6">
  <input
    type="text"
    placeholder="Jane Doe"
    className="w-full bg-surface-container-high border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/40 text-on-surface"
  />
  {/* ... */}
  <button
    type="button"  // type="button" prevents default form submission
    className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-12 py-4 rounded-full font-bold"
  >
    Send Secure Message
  </button>
</form>
```
**Why `type="button"`:** Prevents any accidental navigation/reload since there is no action. Contact page stays a pure Server Component.

### Pattern 3: Color Token Usage in Tailwind v4
**What:** This project uses Tailwind v4's `@theme` block (not the v3 `tailwind.config.js`). All color tokens are CSS custom properties prefixed `--color-`.
**Critical:** Use `bg-primary`, `text-on-surface`, `bg-surface-container-low` etc. — these resolve from `globals.css` `@theme` block. Do NOT use Tailwind's built-in colors (e.g., `bg-stone-100`) except in legacy HTML examples. The screen-example HTMLs mix both; the Next.js implementation should use project tokens only.

### Anti-Patterns to Avoid
- **Using purple colors:** Project constraint — no purple in any design element.
- **Server Actions on the contact form:** The requirement says "no submission required". Adding Server Actions adds unnecessary complexity and could cause errors.
- **Putting all page logic in one file with `'use client'`:** Makes the entire page a client bundle. Extract only the accordion.
- **Using Tailwind v3 `config.js` syntax:** Project uses Tailwind v4 `@theme` CSS vars. Custom colors like `primary`, `on-surface-variant` are only available via the `@theme` block in `globals.css`.

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| FAQ accordion | Custom animation system | `useState` + Tailwind `rotate-180` transition | Simpler, no deps, CSS transition handles the chevron spin |
| Font loading | Manual `@font-face` | Already in `layout.tsx` via `next/font/google` | Fonts already loaded for all pages |
| Icon system | SVG sprite | Material Symbols CDN already in `<head>` | Icons already available site-wide |

---

## Common Pitfalls

### Pitfall 1: Tailwind v4 Color Tokens Not Resolving
**What goes wrong:** Writing `bg-emerald-900` or `bg-stone-50` (v3 Tailwind built-in palette) instead of `bg-primary` or `bg-background`. The screen-example HTML uses both — the Tailwind CDN version includes all standard colors, but the Next.js project only exposes the `@theme` tokens.
**Why it happens:** The screen-example HTML files use the Tailwind CDN which includes the full color palette. The project's `globals.css` only defines custom `@theme` tokens.
**How to avoid:** Only use tokens defined in `globals.css` `@theme` block. Reference the color token table from screen examples' `tailwind.config` block — those map to the `@theme` variables.
**Warning signs:** Invisible backgrounds, wrong colors, classes applying `bg-[#xxxxxx]` fallback.

### Pitfall 2: Accordion Expanding All Items Simultaneously
**What goes wrong:** Using `boolean[]` state — toggling one item doesn't close others.
**Why it happens:** Initializing `useState([false, false, false, false])` and using array index incorrectly.
**How to avoid:** Use `useState<number | null>(null)` — stores the index of the open item, `null` when all closed.

### Pitfall 3: `next build` Fails After Adding `'use client'` Component
**What goes wrong:** If `FaqAccordion.tsx` imports something that uses browser APIs at module level, the build fails with "document is not defined".
**How to avoid:** Keep the accordion component pure — only `useState`, no `window`/`document` references.

### Pitfall 4: GitHub Repo Name Conflict
**What goes wrong:** `gh repo create mho-proposal` might fail if the repo already exists under fmillanjs or if naming differs from SETUP-05 requirement.
**How to avoid:** Check `gh repo list` first. The requirement specifies repo name `mho-proposal`. Use `gh repo create fmillanjs/mho-proposal --public --source=. --push` to create and push in one command.

### Pitfall 5: Vercel Deployment Uses Wrong Root Directory
**What goes wrong:** If Vercel detects the monorepo structure and tries to deploy from `/home/doctor/proposals/MHO/` rather than the `mho-proposal/` subdirectory.
**How to avoid:** Run `vercel` from inside `/home/doctor/proposals/MHO/mho-proposal/`. Vercel auto-detects Next.js project in current directory. Or set `rootDirectory` in Vercel project settings.

---

## Code Examples

### Resources Page Structure
```tsx
// app/resources/page.tsx
import FaqAccordion from './FaqAccordion'

export default function ResourcesPage() {
  return (
    <main className="pt-32 pb-20">
      {/* Hero */}
      <header className="max-w-7xl mx-auto px-8 mb-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-on-surface mb-6 leading-tight">
          Resources &amp; Guidance
        </h1>
        <p className="text-on-surface-variant max-w-2xl mx-auto text-lg leading-relaxed">
          Tools, insights, and practical information to support your journey.
        </p>
      </header>

      {/* Blog/Articles Bento Grid — static placeholder */}
      <section className="max-w-7xl mx-auto px-8 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Featured large card */}
          <article className="md:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container-lowest h-[500px] flex flex-col justify-end p-10">
            {/* background image + overlay */}
          </article>
          {/* Small cards */}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-surface-container-low py-32 rounded-[3rem]">
        <div className="max-w-4xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Common Inquiries</h2>
          </div>
          <FaqAccordion />
        </div>
      </section>

      {/* 988 Crisis Lifeline CTA */}
      <section className="max-w-7xl mx-auto px-8 mt-16">
        <div className="bg-secondary-container rounded-xl p-8 flex items-center justify-between gap-6">
          <div>
            <h3 className="font-headline text-2xl text-on-secondary-fixed font-semibold mb-2">
              988 Suicide &amp; Crisis Lifeline
            </h3>
            <p className="text-on-secondary-fixed-variant">
              Free, confidential support 24/7. Call or text 988.
            </p>
          </div>
          <a href="tel:988" className="bg-primary text-on-primary px-8 py-3 rounded-full font-bold">
            Call 988
          </a>
        </div>
      </section>
    </main>
  )
}
```

### Contact Page 988 Banner + Form Layout
```tsx
// app/contact/page.tsx — Server Component
export default function ContactPage() {
  return (
    <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      {/* Header */}
      <header className="mb-16 max-w-2xl">
        <h1 className="font-headline text-5xl text-primary font-bold mb-6">
          Contact &amp; Support
        </h1>
      </header>

      {/* 988 Crisis Banner — CONT-04 */}
      <section className="mb-20">
        <div className="bg-secondary-container rounded-xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <div className="flex items-center gap-3 text-on-secondary-fixed mb-4">
              <span className="material-symbols-outlined">emergency_home</span>
              <span className="font-label font-bold uppercase tracking-widest text-xs">
                Immediate Support
              </span>
            </div>
            <h2 className="font-headline text-3xl text-on-secondary-fixed font-semibold mb-4">
              988 Suicide &amp; Crisis Lifeline
            </h2>
            <p className="text-on-secondary-fixed-variant max-w-xl">
              Call or text 988 anytime. Help is available 24/7.
            </p>
          </div>
          <a
            href="tel:988"
            className="bg-primary text-on-primary px-10 py-4 rounded-full font-bold text-lg flex items-center gap-3 shadow-lg"
          >
            <span className="material-symbols-outlined">call</span>
            Call 988
          </a>
        </div>
      </section>

      {/* Contact Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form — CONT-01 */}
        <div className="lg:col-span-7 bg-surface-container-low rounded-[2rem] p-8 md:p-12">
          <h3 className="font-headline text-2xl text-primary font-semibold mb-8">
            Secure Inquiry Form
          </h3>
          <form className="space-y-6">
            {/* inputs */}
            <button type="button" className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-12 py-4 rounded-full font-bold">
              Send Secure Message
            </button>
          </form>
        </div>

        {/* Office Details Sidebar — CONT-02, CONT-03 */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-surface-container-lowest border border-outline-variant/10 rounded-[2rem] p-8 shadow-sm">
            <h3 className="font-headline text-2xl text-primary font-semibold mb-6">
              Office Details
            </h3>
            {/* address, phone, hours using Material Symbols icons */}
          </div>
        </div>
      </div>
    </main>
  )
}
```

### GitHub + Vercel Deployment Commands
```bash
# SETUP-05: Create GitHub repo and push
cd /home/doctor/proposals/MHO/mho-proposal
gh repo create fmillanjs/mho-proposal --public --source=. --remote=origin --push

# SETUP-06: Deploy to Vercel
vercel --prod
# Follow prompts: link to fmillanjs account, project name "mho-proposal"
# Framework auto-detected as Next.js
```

---

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| git | SETUP-05 push | Yes | 2.34.1 | — |
| GitHub CLI (`gh`) | SETUP-05 repo create | Yes | authenticated as fmillanjs | — |
| Vercel CLI (`vercel`) | SETUP-06 deploy | Yes | 50.25.3 | Vercel dashboard import |
| Node.js | Build | Yes | v22.18.0 (nvm) | — |
| `next build` | Verify before deploy | Yes — passes cleanly | 16.2.1 | — |

**No missing dependencies.** The project already builds successfully. No GitHub remote is currently configured (confirmed: `git remote` returns empty). The `mho-proposal` repo does not yet exist on GitHub (not in `gh repo list` output).

---

## State of the Art

| Old Approach | Current Approach | Impact |
|--------------|------------------|--------|
| Tailwind v3 `tailwind.config.js` | Tailwind v4 `@theme` CSS vars in `globals.css` | Must use `--color-*` variable names; standard palette classes like `text-emerald-900` are NOT available |
| React `useFormState` | React 19 `useActionState` | Not needed here — form is display-only |
| `next export` for static sites | All pages auto-detected as `○ (Static)` in Next.js 16 | No config needed; build output confirms all 5 pages are static |

---

## Open Questions

1. **Vercel account linkage**
   - What we know: `vercel` CLI is installed and logged in; `gh` is authenticated as fmillanjs
   - What's unclear: Whether the Vercel account is already linked to fmillanjs or a different account
   - Recommendation: Run `vercel whoami` at start of SETUP-06 task to confirm account before deploying

2. **Map placeholder on Contact page**
   - What we know: `screen-examples/contact.html` uses a `lh3.googleusercontent.com` image as a map visual
   - What's unclear: Whether to use the same external image or a simple styled div placeholder
   - Recommendation: Use the same image URL from the screen example (it is already used in Footer.tsx for the location thumbnail)

---

## Validation Architecture

No automated test framework is configured or needed for this phase. All validation is visual/build-based.

### Build Gate
```bash
cd /home/doctor/proposals/MHO/mho-proposal
npm run build
# Expected: all 5 routes show ○ (Static), no TypeScript errors
```

### Phase Gate Checklist (manual)
| Req ID | Verification Method |
|--------|---------------------|
| RES-01 | Click each FAQ item in browser — expands and collapses |
| RES-02 | Resources page renders blog grid with placeholder cards |
| RES-03 | Visible "Call 988" link present on Resources page |
| RES-04 | Resources page layout matches screen-examples/resources.html |
| CONT-01 | Contact page renders form with styled inputs |
| CONT-02 | Contact page shows office address |
| CONT-03 | Contact page shows office hours |
| CONT-04 | Prominent 988 banner visible at top of contact main content |
| SETUP-05 | `gh repo view fmillanjs/mho-proposal` returns repo info |
| SETUP-06 | Vercel URL loads; all 5 nav links work without 404s |

---

## Project Constraints (from CLAUDE.md)

| Directive | Impact on This Phase |
|-----------|---------------------|
| Never use purple in any design element | No purple colors anywhere — use project tokens only (sage green, warm brown, clay) |
| Design fidelity must match screen-examples | Resources and Contact pages must match the HTML examples closely |
| Platform: Next.js on Vercel | Deploy to Vercel, not other platforms |
| Scope: visual demo only — no backend, no real data | Contact form is display-only; no Server Actions, no database |
| Fast turnaround | Implement both pages in minimal tasks |
| Commit continuously | Commit after each page implementation and after deployment setup |

---

## Sources

### Primary (HIGH confidence)
- Next.js 16 internal docs at `node_modules/next/dist/docs/01-app/03-api-reference/01-directives/use-client.md` — Server/Client Component boundary pattern
- Next.js 16 internal docs at `node_modules/next/dist/docs/01-app/02-guides/forms.md` — form patterns (confirmed display-only is valid)
- `app/globals.css` (direct read) — Tailwind v4 `@theme` color tokens
- `app/layout.tsx` (direct read) — font and icon CDN setup already in place
- `package.json` (direct read) — verified library versions
- `screen-examples/resources.html` and `screen-examples/contact.html` (direct read) — authoritative visual designs
- `npm run build` output (executed) — confirmed all 5 routes build to static with zero errors

### Secondary (MEDIUM confidence)
- CLI availability: `vercel --version` (50.25.3), `gh auth status` (fmillanjs), `git --version` (2.34.1) — all verified by direct execution
- GitHub repo list — confirmed `mho-proposal` does not yet exist remotely

### Tertiary (LOW confidence)
- None

---

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH — all versions verified from package.json and node_modules
- Architecture patterns: HIGH — derived from existing working page files and official Next.js 16 docs
- Pitfalls: HIGH — derived from direct inspection of project code and docs
- Deploy path: HIGH — both CLIs installed, build passes, auth confirmed

**Research date:** 2026-03-28
**Valid until:** 2026-04-28 (stable stack — Next.js, Vercel, Tailwind v4 unlikely to change in 30 days)
