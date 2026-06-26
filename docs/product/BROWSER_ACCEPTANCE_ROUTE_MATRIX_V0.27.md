# Browser Acceptance Route Matrix — V0.27

> Pre-cloud QA document. All paths verified against local dev build.
> Branch: `main` | HEAD: `9721214` | Status: **Pre-Cloud Candidate**

---

## 18 Routes

### 1. `/` — Homepage

| Field | Value |
|-------|-------|
| **Acceptance goal** | Visitors see the AgentHR marketplace overview, hero section, search, five-track layout, trust layer, and demo banner. |
| **Expected behavior** | Hero heading and subtitle render in selected language. Search box is present. Five tracks display with icons and descriptions. MVP notice / demo-only banner is visible. Footer and site-nav render. |
| **Forbidden behavior** | 404, blank page, broken images, server error, missing demo banner, Chinese text in English mode. |
| **zh/en checkpoints** | `t('home.hero.title')` renders correctly in both modes. |
| **Mock boundary** | All marketplace stats are static seed counts. No real data. |
| **Common failures** | i18n key missing, locale not propagated, hardcoded Chinese in English mode. |
| **Blocker status** | NOT BLOCKED |

---

### 2. `/agents` — Agent Directory

| Field | Value |
|-------|-------|
| **Acceptance goal** | Browse and filter all agent templates. |
| **Expected behavior** | Agent cards display with name, category, risk level, platform score. Filters work (category, status, search). Agent count updates. |
| **Forbidden behavior** | Empty state without message, filter not working, Chinese text in English mode. |
| **zh/en checkpoints** | `t('agents.title')`, `t('agents.count')`, `t('agents.noResults')` correct in both modes. |
| **Mock boundary** | Agent data is seed data. No real agent execution. |
| **Common failures** | Filter state not resetting, search debounce too aggressive, no results message missing. |
| **Blocker status** | NOT BLOCKED |

---

### 3. `/agents/senior-code-reviewer` — Agent Detail

| Field | Value |
|-------|-------|
| **Acceptance goal** | View full details of a specific agent package. |
| **Expected behavior** | Agent name, description, price, risk level, package contents, install guide, highlights, use cases all render. Back link to `/agents` works. |
| **Forbidden behavior** | Blank page, missing sections, hardcoded Chinese in English mode. |
| **zh/en checkpoints** | `t('agent.overview')`, `t('agent.price')`, `t('agent.back')` correct in both modes. |
| **Mock boundary** | Agent detail drawn from seed DB. No real LLM execution. |
| **Common failures** | Slug not found → 500 instead of 404, missing package contents section. |
| **Blocker status** | NOT BLOCKED |

---

### 4. `/submit` — Submit Entry

| Field | Value |
|-------|-------|
| **Acceptance goal** | Entry point for agent package submission. |
| **Expected behavior** | Page shows submission description, mock notice, flow steps (select → validate → view results). CTA to `/submit/upload`. |
| **Forbidden behavior** | No CTA to upload, no mock notice, Chinese text in English mode. |
| **zh/en checkpoints** | `t('submit.title')`, `t('submit.mockTitle')`, `t('submit.startUpload')` correct in both modes. |
| **Mock boundary** | All submission is local mock. No real public upload. |
| **Common failures** | Upload link broken, missing mock disclaimer. |
| **Blocker status** | NOT BLOCKED |

---

### 5. `/submit/upload` — Submit Upload

| Field | Value |
|-------|-------|
| **Acceptance goal** | Upload an agent package for validation and review. |
| **Expected behavior** | "Start Validation" button present. "Submit for Review" button present. Sample packages listed. Selecting a sample enables validation flow. |
| **Forbidden behavior** | **Validation button missing.** Submit button missing. No sample packages listed. |
| **zh/en checkpoints** | `t('upload.startValidation')` and `t('upload.submitReview')` correct in both modes. |
| **Mock boundary** | Uploads stored in local `storage/` only. No cloud storage. |
| **Common failures** | **submit/upload validation button missing** — regression. Both `startValidation` and `submitForReview` must be present. Form element for submit must wrap `submitForReview` action. |
| **Blocker status** | ⚠️ TRACKED — see regression point 2 |

---

### 6. `/submit/success` — Submit Success

| Field | Value |
|-------|-------|
| **Acceptance goal** | Confirm successful submission. |
| **Expected behavior** | Shows submission ID, next steps, links to review queue and agent directory. |
| **Forbidden behavior** | Missing submission ID, broken links, Chinese text in English mode. |
| **zh/en checkpoints** | `t('success.title')`, `t('success.submissionId')`, `t('success.nextSteps')` correct. |
| **Mock boundary** | Mock submission ID from local SQLite. No real upload. |
| **Common failures** | Missing navigation links. |
| **Blocker status** | NOT BLOCKED |

---

### 7. `/admin` — Admin Dashboard

| Field | Value |
|-------|-------|
| **Acceptance goal** | Admin overview panel. |
| **Expected behavior** | Mock-only banner displayed. Admin sections listed (agents, submissions, payments, etc.). Links to each section work. |
| **Forbidden behavior** | No mock banner, accessible without auth, Chinese text in English mode. |
| **zh/en checkpoints** | `t('admin.title')`, `t('admin.mockBanner')` correct in both modes. |
| **Mock boundary** | All admin data is mock seed data. No real user data. |
| **Common failures** | Missing mock banner, broken section links. |
| **Blocker status** | NOT BLOCKED |

---

### 8. `/admin/submissions` — Submission Review Queue

| Field | Value |
|-------|-------|
| **Acceptance goal** | Review pending agent submissions. |
| **Expected behavior** | List of submissions with status, approve/reject actions for pending items. |
| **Forbidden behavior** | No submissions listed, approve/reject broken, Chinese text in English mode. |
| **zh/en checkpoints** | `t('admin.submissionReview')`, `t('admin.pending')`, `t('admin.approved')` correct. |
| **Mock boundary** | Submissions from local SQLite only. |
| **Common failures** | Review action buttons missing. |
| **Blocker status** | NOT BLOCKED |

---

### 9. `/checkout/senior-code-reviewer` — Checkout

| Field | Value |
|-------|-------|
| **Acceptance goal** | Mock purchase flow for an agent package. |
| **Expected behavior** | Agent details shown. Mock mode notice displayed. Checkout button present. No real payment processing. |
| **Forbidden behavior** | Real payment attempted, no mock notice, Chinese text in English mode. |
| **zh/en checkpoints** | `t('pricing.mockPay')` or equivalent mock notice present. |
| **Mock boundary** | Payment is mock-only. No real money moves. |
| **Common failures** | Missing mock payment disclaimer. |
| **Blocker status** | NOT BLOCKED |

---

### 10. `/checkout/senior-code-reviewer/success` — Checkout Success

| Field | Value |
|-------|-------|
| **Acceptance goal** | Confirm successful checkout. |
| **Expected behavior** | Shows order confirmation. Reminder that it's a mock transaction. |
| **Forbidden behavior** | Indicates real payment processed, Chinese text in English mode. |
| **zh/en checkpoints** | Mock transaction notice present in both modes. |
| **Mock boundary** | Entire transaction is simulated. |
| **Common failures** | No mock reminder on success page. |
| **Blocker status** | NOT BLOCKED |

---

### 11. `/account` — My Dashboard

| Field | Value |
|-------|-------|
| **Acceptance goal** | User account overview. |
| **Expected behavior** | Account stats (agents, uploads, orders, downloads). Quick links to reviews, uploads, API keys. Mock account notice displayed. |
| **Forbidden behavior** | No mock notice, missing stats, Chinese text in English mode. |
| **zh/en checkpoints** | `t('account.title')`, `t('account.mockNotice')` correct. |
| **Mock boundary** | All account data is mock/simulated. |
| **Common failures** | Mock notice missing, quick links broken. |
| **Blocker status** | NOT BLOCKED |

---

### 12. `/account/reviews` — My Reviews

| Field | Value |
|-------|-------|
| **Acceptance goal** | View and manage user reviews. |
| **Expected behavior** | List of reviews given by the user. Option to add new reviews. |
| **Forbidden behavior** | Empty state without message, Chinese text in English mode. |
| **zh/en checkpoints** | Review-related i18n keys render correctly. |
| **Mock boundary** | Reviews stored in local DB. |
| **Common failures** | Reviews not loading, submit review action broken. |
| **Blocker status** | NOT BLOCKED |

---

### 13. `/developers/api-keys` — API Key Management

| Field | Value |
|-------|-------|
| **Acceptance goal** | Create and manage API keys. |
| **Expected behavior** | List of existing keys with label, status, created date. Create new key action available. |
| **Forbidden behavior** | Real API keys exposed, Chinese text in English mode. |
| **zh/en checkpoints** | `t('dev.apiKeys')`, `t('dev.createKey')`, `t('dev.label')` correct. |
| **Mock boundary** | All keys are mock/simulated. |
| **Common failures** | Create key action missing, key list empty without message. |
| **Blocker status** | NOT BLOCKED |

---

### 14. `/developers/usage` — API Usage

| Field | Value |
|-------|-------|
| **Acceptance goal** | View API usage metrics. |
| **Expected behavior** | Usage stats (total calls, succeeded, failed, success rate). Recent calls list. Mock usage notice. |
| **Forbidden behavior** | No usage stats, no mock notice, Chinese text in English mode. |
| **zh/en checkpoints** | `t('dev.totalCalls')`, `t('dev.mockUsage')` correct. |
| **Mock boundary** | Usage data is mock/simulated. |
| **Common failures** | Mock usage notice missing. |
| **Blocker status** | NOT BLOCKED |

---

### 15. `/developers/docs` — Developer Docs

| Field | Value |
|-------|-------|
| **Acceptance goal** | Developer documentation landing page. |
| **Expected behavior** | Links to API overview, MCP guide, API key management, CLI tools, webhooks. |
| **Forbidden behavior** | Missing links, Chinese text in English mode. |
| **zh/en checkpoints** | `t('docs.category.developer.title')`, developer doc links correct. |
| **Mock boundary** | Documentation is static content. |
| **Common failures** | Missing sections, broken links. |
| **Blocker status** | NOT BLOCKED |

---

### 16. `/docs` — Documentation Center

| Field | Value |
|-------|-------|
| **Acceptance goal** | Main documentation hub. |
| **Expected behavior** | Categories: Getting Started, Upload Agent, Developer, Trust & Safety, FAQ. Each category has description and links. |
| **Forbidden behavior** | Empty categories, broken links, Chinese text in English mode. |
| **zh/en checkpoints** | `t('docs.title')`, category titles and descriptions correct in both modes. |
| **Mock boundary** | Static content only. |
| **Common failures** | Category descriptions missing, FAQ links broken. |
| **Blocker status** | NOT BLOCKED |

---

### 17. `/docs/faq` — FAQ

| Field | Value |
|-------|-------|
| **Acceptance goal** | Browse frequently asked questions. |
| **Expected behavior** | All 20 FAQ questions and answers render. Expand/collapse works. Back to docs link. |
| **Forbidden behavior** | Missing questions, broken expand/collapse, Chinese text in English mode. |
| **zh/en checkpoints** | `t('faq.title')`, all FAQ Q&A pairs correct in both modes. |
| **Mock boundary** | Static content. |
| **Common failures** | Questions truncated, answers missing. |
| **Blocker status** | NOT BLOCKED |

---

### 18. `/docs/ai-agent-instructions` — AI Agent Instructions

| Field | Value |
|-------|-------|
| **Acceptance goal** | Instructions for AI assistants on how to interact with AgentHR. |
| **Expected behavior** | Renders the AI agent instructions page content. Links to related docs. |
| **Forbidden behavior** | Missing content, Chinese text in English mode. |
| **zh/en checkpoints** | `t('docs.link.aiAgentInstructions')` correct. |
| **Mock boundary** | Static instruction content. |
| **Common failures** | Page not rendering. |
| **Blocker status** | NOT BLOCKED |

---

## Regression Point 1: English Mode Chinese Residue

**Observation:** In English mode (`lang=en`), certain pages/components may still render Chinese text due to:
- Hardcoded Chinese strings in components not wrapped in `t()` calls
- i18n key missing in `DICT.en` but present in `DICT.zh`
- Fallback to Chinese when `t()` key not found in `en` dictionary

**Verification:** Run `npx tsx scripts/smoke-english-browser-visible.ts` to confirm no Chinese residue in English mode.

**Status:** TRACKED — must pass before Go.

---

## Regression Point 2: Submit/Upload Validation Button Missing

**Observation:** The `/submit/upload` page must contain both:
- `startValidation` button — triggers static validation of the selected sample package
- `submitForReview` button/form — submits the validated package for review

**Common failure mode:** One or both buttons missing after UI refactoring. The `<form>` element wrapping `submitForReview` must also be present.

**Verification:** Check `src/app/submit/upload/page.tsx` contains both `startValidation` and `submitForReview`, plus a `<form>` element.

**Status:** TRACKED — must pass before Go.

---

## Go / No-Go Criteria

### Go Criteria (all must pass)
1. All 18 routes render without 404 or 500 errors
2. English mode shows zero Chinese text (passes `smoke-english-browser-visible.ts`)
3. `/submit/upload` has both `startValidation` and `submitForReview` buttons
4. All mock/demo disclaimers are present on `/admin`, `/submit`, `/checkout`, and footer
5. Navigation links for all 18 routes are functional
6. Language switch (zh ↔ en) toggles all visible text correctly
7. No hardcoded `href="#"` in any key page component

### No-Go Criteria (any triggers halt release)
1. ❌ Any route returns 404 or 500
2. ❌ English mode has visible Chinese text
3. ❌ Submit/upload validation or submit button missing
4. ❌ Admin panel accessible without any auth
5. ❌ Real payment attempted (checkout must stay mock)
6. ❌ `.env`, `dev.db`, or secrets committed to staging or prod branch

---

*Document generated 2026-06-26 for V0.27 pre-cloud QA gate.*
