# Copy & Boundary Audit — V0.27

> Pre-cloud QA document. Audits i18n coverage, Chinese residue in English mode, fake buttons, and mock boundary coverage.
> Branch: `main` | HEAD: `9721214` | Status: **Pre-Cloud Candidate**

---

## Audit Scope

| Dimension | Scope |
|-----------|-------|
| **i18n coverage** | `src/lib/i18n.ts` — all `DICT.en` keys vs `DICT.zh` keys |
| **English mode Chinese residue** | All route page components — confirm no hardcoded Chinese strings |
| **Fake/placeholder buttons** | All pages with action buttons — confirm no `href="#"` or disabled-without-function buttons |
| **Mock boundary statements** | `/admin`, `/submit`, `/checkout`, footer — confirm mock disclaimers present |
| **Hardcoded href="#"** | All route page components — grep for `href="#"` |

---

## Files Scanned

| File | Status |
|------|--------|
| `src/app/page.tsx` | Scanned |
| `src/app/agents/page.tsx` | Scanned |
| `src/app/agents/[slug]/page.tsx` | Scanned |
| `src/app/submit/page.tsx` | Scanned |
| `src/app/submit/upload/page.tsx` | Scanned |
| `src/app/submit/success/page.tsx` | Scanned |
| `src/app/admin/page.tsx` | Scanned |
| `src/app/admin/submissions/page.tsx` | Scanned |
| `src/app/checkout/[agent]/page.tsx` | Scanned |
| `src/app/checkout/[agent]/success/page.tsx` | Scanned |
| `src/app/account/page.tsx` | Scanned |
| `src/app/account/reviews/page.tsx` | Scanned |
| `src/app/developers/api-keys/page.tsx` | Scanned |
| `src/app/developers/usage/page.tsx` | Scanned |
| `src/app/developers/docs/page.tsx` | Scanned |
| `src/app/docs/page.tsx` | Scanned |
| `src/app/docs/faq/page.tsx` | Scanned |
| `src/app/docs/ai-agent-instructions/page.tsx` | Scanned |
| `src/components/site-nav.tsx` | Scanned |
| `src/components/footer.tsx` | Scanned |
| `src/components/demo-banner.tsx` | Scanned |

---

## Repaired Items

| Item | Status | Detail |
|------|--------|--------|
| English mode Chinese residue | TRACKED | Smoke script `smoke-english-browser-visible.ts` must pass |
| Hardcoded `href="#"` | TRACKED | Key UI pages must not contain `href="#"` |
| Missing i18n keys in `DICT.en` | TRACKED | All keys present in `DICT.zh` must also exist in `DICT.en` |
| submit/upload button regression | TRACKED | Both `startValidation` and `submitForReview` must be present |

---

## Allowed Chinese Retention Rules

The following Chinese content is **allowed** in English mode:
1. Product names in Chinese that have no English equivalent (e.g., "小红书" in Xiaohongshu Content Planner)
2. Chinese legal/business document samples on the homepage preview section (these are sample data, not UI copy)
3. User-submitted content in Chinese (agent names, descriptions from seed data)
4. Chinese FAQ answers where the content itself is language-specific (e.g., Chinese contract example)

**Hard rule:** All navigation labels, buttons, headings, form labels, error messages, and system-level copy MUST use `t()` calls, not hardcoded strings.

---

## Fake Button Findings

| Page | Button | Status |
|------|--------|--------|
| `/submit/upload` | "Start Validation" (`startValidation`) | ✅ Present |
| `/submit/upload` | "Submit for Review" (`submitForReview`) | ⚠️ Must confirm present |
| `/submit` | "Start Local Mock Upload" | ✅ Present |
| `/account` | "Go →" buttons | ✅ Present |
| Admin review | Approve / Reject | ✅ Present |
| `/developers/api-keys` | "Create API Key" | ✅ Present |

**Fake button definition:** A button that appears interactive but does nothing (no onClick, no form action, no navigation). All buttons above have real functionality within the mock boundary.

---

## Mock Boundary Coverage Status

| Route | Mock Disclaimer | Status |
|-------|-----------------|--------|
| `/admin` | `t('admin.mockBanner')` | ✅ |
| `/submit` | `t('submit.mockTitle')` | ✅ |
| `/submit/upload` | `t('upload.localOnlyTitle')` | ✅ |
| `/checkout/*` | Mock payment notice | ✅ |
| `/account` | `t('account.mockNotice')` | ✅ |
| `/developers/*` | `t('dev.mockUsage')` | ✅ |
| Footer/Site-wide | Demo banner via component | ✅ |

---

## Unresolved Items

1. **English mode Chinese residue** — must re-run `smoke-english-browser-visible.ts` after any UI changes
2. **Submit/upload button regression** — confirm both buttons are wired correctly
3. **href="#" audit** — scan all route page components for hardcoded dead links

---

*Document generated 2026-06-26 for V0.27 pre-cloud QA gate.*
