---
phase: 1
slug: foundation
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-03-28
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Visual smoke-test (no test framework in Phase 1) |
| **Config file** | none — no test framework needed |
| **Quick run command** | `npm run dev` (verify app boots) |
| **Full suite command** | `npm run build` (verify production build succeeds) |
| **Estimated runtime** | ~10 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm run build`
- **After every plan wave:** Run `npm run build`
- **Before `/gsd:verify-work`:** Build must succeed + visual check
- **Max feedback latency:** 10 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|-----------|-------------------|-------------|--------|
| 1-01-01 | 01 | 1 | SETUP-01 | build | `npm run build` | N/A | pending |
| 1-01-02 | 01 | 1 | SETUP-02 | grep | `grep "primary" tailwind.config.ts or globals.css` | N/A | pending |
| 1-01-03 | 01 | 1 | SETUP-03 | build | `npm run build` | N/A | pending |
| 1-01-04 | 01 | 1 | SETUP-04 | visual | Material Symbol renders in browser | N/A | pending |
| 1-01-05 | 01 | 1 | DESIGN-01 | grep | `grep "#fcf9f4" globals.css or tailwind config` | N/A | pending |
| 1-01-06 | 01 | 1 | DESIGN-02 | grep | `grep -i "purple" globals.css` (should return empty) | N/A | pending |
| 1-01-07 | 01 | 1 | DESIGN-03 | visual | Noto Serif + Manrope render correctly | N/A | pending |

*Status: pending / green / red / flaky*

---

## Wave 0 Requirements

Existing infrastructure covers all phase requirements — Phase 1 IS the infrastructure setup.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Fonts render correctly | SETUP-03, DESIGN-03 | Visual check required | Open localhost, verify Noto Serif on headings and Manrope on body text |
| Material Symbols display | SETUP-04 | Visual check required | Verify icon renders as expected glyph, not missing character |
| No purple in palette | DESIGN-02 | Visual + grep | Grep config for purple/violet hex codes, visually confirm no purple elements |

---

## Validation Sign-Off

- [ ] All tasks have automated verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 10s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
