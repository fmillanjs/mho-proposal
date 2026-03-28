---
phase: 4
slug: inner-pages
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-28
---

# Phase 4 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Next.js dev server + visual inspection |
| **Config file** | `next.config.ts` |
| **Quick run command** | `npm run build` |
| **Full suite command** | `npm run build && npm run start` |
| **Estimated runtime** | ~15 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm run build`
- **After every plan wave:** Run `npm run build && npm run start`
- **Before `/gsd:verify-work`:** Full suite must be green
- **Max feedback latency:** 15 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 04-01-01 | 01 | 1 | ABOUT-01 | build + grep | `npm run build && grep -l "Mission" app/about/page.tsx` | ✅ | ⬜ pending |
| 04-01-02 | 01 | 1 | ABOUT-02 | build + grep | `npm run build && grep -l "Meet the Team" app/about/page.tsx` | ✅ | ⬜ pending |
| 04-01-03 | 01 | 1 | ABOUT-03 | build + grep | `npm run build && grep -l "values\|Empathy\|Evidence" app/about/page.tsx` | ✅ | ⬜ pending |
| 04-01-04 | 01 | 1 | ABOUT-04 | build | `npm run build` | ✅ | ⬜ pending |
| 04-02-01 | 02 | 1 | SERV-01 | build + grep | `npm run build && grep -l "Psychiatric Evaluations" app/services/page.tsx` | ✅ | ⬜ pending |
| 04-02-02 | 02 | 1 | SERV-02 | build + grep | `npm run build && grep -l "Medication Management" app/services/page.tsx` | ✅ | ⬜ pending |
| 04-02-03 | 02 | 1 | SERV-03 | build | `npm run build` | ✅ | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

Existing infrastructure covers all phase requirements. No new test framework needed — Next.js build validation and grep-based content checks suffice for this visual demo phase.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| About page visual fidelity to screen-example | ABOUT-04 | Layout/spacing requires visual comparison | Compare browser render of /about to screen-examples/about.html |
| Services page visual fidelity to screen-example | SERV-03 | Layout/spacing requires visual comparison | Compare browser render of /services to screen-examples/services.html |
| Team card grayscale hover effect | ABOUT-02 | CSS hover requires browser interaction | Hover over team cards, verify grayscale-to-color transition |

---

## Validation Sign-Off

- [ ] All tasks have automated verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 15s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
