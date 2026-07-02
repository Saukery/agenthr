# C7 — Real Auth / Payment Design Gate

> **DESIGN ONLY — NO IMPLEMENTATION**
> 本文档仅提供设计方案和推荐路线。不涉及代码实现、不安装依赖、不连接真实服务、不修改 env/schema。

**Date:** 2026-07-02
**Status:** Design gate — awaiting Boss approval before any implementation
**Project:** AgentHR — staging/vercel-neon-demo
**Preceding gates:** C1-C4 (deploy, domain, demo), C5 (copy polish), C6 (security debt plan)

---

## 1. Executive Summary

AgentHR currently operates as a **public commercial demo** (`runtimeMode=mock`, `paymentMode=mock`). All auth, payment, and runtime functions are simulated. Before serving real customers, we need a clear path to production-grade auth and payment.

**This document defines that path — not the implementation.**

---

## 2. Current State Audit

### 2.1 Auth — DIY Mock System

| Aspect | Current State | Risk |
|--------|--------------|------|
| Identity provider | None — custom DIY | No SSO, no 2FA, no password reset |
| Password hashing | PBKDF2-SHA512, 10,000 iterations | Below OWASP 2025 recommendation (600,000+) |
| Session management | Cookie-based (`agenthr_session`), 7-day expiry | No CSRF, no refresh tokens |
| Admin guard | `requireAdminUser()` with `AGENTHR_DEMO_ADMIN_ENABLED` bypass | Trivially bypassed in current env |
| API auth | `validateMockAuth()` — checks `Bearer aghr_mock_*` prefix only | No real authentication |
| Sign-in page | Rendered with `readOnly` inputs, `disabled` buttons | Not functional |
| Register page | Same — form present, not wired to actions | Not functional |
| Middleware | None — per-page guards only | No centralized enforcement |
| Rate limiting | None | Brute force risk |
| OAuth/SAML | None | No enterprise customer support |

**Key files:**
- `src/lib/local-auth.ts` — hash/verify functions
- `src/lib/auth-session.ts` — session create/validate
- `src/lib/api-key-auth.ts` — mock API key validation
- `src/lib/runtime-api.ts` — `validateMockAuth()`
- `src/lib/admin-guard.ts` — admin page guard
- `src/app/auth/sign-in/` — sign-in page + actions
- `src/app/auth/register/` — register page + actions

### 2.2 Payment — Mock/Sandbox Only

| Aspect | Current State | Risk |
|--------|--------------|------|
| Payment providers | `MOCK` and `ALIPAY_SANDBOX`, both point to same mock | No real transaction processing |
| Checkout flow | `checkoutAction` directly sets status to PAID | Bypasses payment entirely |
| Order lifecycle | CREATED → PAID (immediate, no payment step) | No payment verification |
| Payment state machine | Well-designed interface (`payment-state-machine.ts`) | Correct architecture, not used |
| Provider registry | `payment-provider.ts` with mock-only implementations | Pattern ready for real providers |
| Payment methods UI | Mock Pay (active), Alipay/WeChat/Bank (Coming Soon, disabled) | Ready for real integration |
| Webhooks | Alipay notify route exists — mock signature only | `startsWith('mock_')` check |
| Invoices/receipts | Not implemented | Need for real payments |
| Refunds | Model exists (`PaymentRefundMock`), no real flow | — |

**Key files:**
- `src/lib/payment-types.ts` — type definitions
- `src/lib/payment-provider.ts` — provider registry
- `src/lib/alipay-sandbox-mock.ts` — mock provider
- `src/lib/payment-state-machine.ts` — state transitions
- `src/app/checkout/[agent]/` — checkout page + actions
- `src/app/api/v1/payments/` — payment API routes
- `src/app/pricing/page.tsx` — pricing tiers

### 2.3 Current Prisma Models (relevant to Auth/Payment)

**Auth-related:**
- `User` — email, name, role, userType, passwordHash
- `Session` — userId, token, expiresAt
- `MockUser` — name, email (used by purchase/download flows)
- `DeveloperAccount` — name, handle, email, status
- `ApiKeyMock` — developerId, keyPrefix, keyHashMock

**Payment-related:**
- `Purchase` — orderNo, amountCny, status, provider, mode
- `DownloadGrant` — purchaseId, userId, agentId, status, expiresAt
- `LicenseKey` — purchaseId, key, status
- `PaymentTransaction` — orderNo, provider, tradeNoMock, amountCny
- `PaymentEvent` — transactionId, eventType, signatureVerifiedMock
- `PaymentRefundMock` — transactionId, amountCny, reason
- `CreditBalance`, `UsageLog`, `AgentRun` — usage tracking

---

## 3. Auth Provider Comparison

### 3.1 Option A: Clerk

| Dimension | Assessment |
|-----------|-----------|
| **Vercel integration** | First-class — middleware, edge-compatible, `<ClerkProvider>` wrapper |
| **Setup speed** | Fastest — 15 min to working sign-in, pre-built UI components |
| **Features** | SSO, MFA, passwordless, OAuth (Google/GitHub/...), webhooks, organization management |
| **Multi-tenancy** | `Organization` and `OrganizationMembership` built-in — maps well to AgentHR's enterprise use case |
| **Data residency** | US/EU — data stored on Clerk infrastructure (vendor lock-in risk) |
| **Pricing** | Free up to 10,000 MAU; $0.02/MAU beyond. Enterprise: custom pricing |
| **Downsides** | Proprietary; user data lives on Clerk (not your DB); API key exposure risk; vendor dependency |
| **Best for** | Fast commercial launch; teams that want minimal auth engineering |

### 3.2 Option B: Auth.js (NextAuth v5)

| Dimension | Assessment |
|-----------|-----------|
| **Vercel integration** | Well-supported, edge-compatible since v5 |
| **Setup speed** | Moderate — 1-2 days to configure providers, database adapter, callbacks |
| **Control** | Full — you own auth logic, session storage, user model |
| **Prisma adapter** | Official `@auth/prisma-adapter` — maps directly to existing Prisma models |
| **Multi-tenancy** | Manual — must build organization/membership models |
| **OAuth providers** | Broad support (GitHub, Google, email, custom) |
| **Pricing** | Free and open source |
| **Downsides** | More engineering effort; session-edge complexity; self-managed security |
| **Best for** | Teams that want full control and are willing to invest auth engineering |

### 3.3 Option C: Supabase Auth

| Dimension | Assessment |
|-----------|-----------|
| **Vercel integration** | Works but adds dependency on Supabase infrastructure |
| **Setup speed** | Moderate — requires Supabase project setup |
| **Database** | Supabase uses PostgreSQL — **conflicts with existing Neon** (two Postgres providers) |
| **Vendor lock-in** | Strong — auth is tightly coupled to Supabase ecosystem |
| **Pricing** | Free tier available; scales with MAU |
| **Recommendation** | ❌ Not recommended — adds unnecessary second DB dependency on top of Neon |

### 3.4 Option D: Self-Built Auth (Current Path)

| Dimension | Assessment |
|-----------|-----------|
| **Current state** | Partially built (PBKDF2, sessions, guards) but not functional |
| **Effort to complete** | 2-4 weeks for production-grade (OAuth, MFA, rate limiting, password reset, audit log) |
| **Security risk** | High — rolling your own auth is the #1 source of security breaches |
| **Recommendation** | ❌ Not recommended for production — use a proven provider |

### 3.5 Auth Recommendation

```
┌─────────────────────────────────────────────────────────┐
│ RECOMMENDED: Clerk for commercial launch                │
│                                                         │
│ Phase 2 (Real Auth): Clerk — fastest to market,         │
│ built-in organization model, Vercel-native.             │
│                                                         │
│ Phase 4 (Production): Evaluate migration to Auth.js     │
│ if vendor independence or data residency becomes        │
│ critical.                                               │
│                                                         │
│ Supabase Auth: NOT recommended (Neon conflict).         │
│ Self-built: NOT recommended for production.             │
└─────────────────────────────────────────────────────────┘
```

---

## 4. Payment Provider Comparison

### 4.1 Option A: Stripe

| Dimension | Assessment |
|-----------|-----------|
| **International** | Best-in-class — 135+ currencies, global tax (VAT/GST), local payment methods |
| **Vercel integration** | Official `@vercel/stripe` middleware; edge-compatible webhooks |
| **Subscription** | Billing, invoicing, metered usage — matches AgentHR's per-agent/per-call pricing model |
| **Webhooks** | Robust webhook system with retry, idempotency, signature verification |
| **Pricing** | 2.9% + $0.30 per transaction (US); varies by region |
| **Chinese market** | Limited — no Alipay/WeChat Pay natively; requires Stripe Connect or third-party |
| **Tax handling** | Stripe Tax for automated VAT/GST/sales tax |
| **Downsides** | Not optimized for Chinese domestic users; CNY settlement requires additional setup |

### 4.2 Option B: Alipay (支付宝)

| Dimension | Assessment |
|-----------|-----------|
| **Chinese users** | Dominant payment method in China — essential for domestic market |
| **Enterprise requirements** | Requires registered Chinese business entity (营业执照), ICP filing |
| **Integration complexity** | High — RSA/SHA256 signature, synchronous + asynchronous notify, return URL handling |
| **Sandbox** | Alipay Sandbox available — good for testing before production |
| **Subscription** | Subscription/periodic payments supported but less flexible than Stripe |
| **Downsides** | No international support; no English docs; slow approval process |
| **Current code readiness** | Payment state machine and provider pattern already modeled for Alipay |

### 4.3 Option C: WeChat Pay (微信支付)

| Dimension | Assessment |
|-----------|-----------|
| **Chinese users** | Essential alongside Alipay for full Chinese market coverage |
| **Enterprise requirements** | Similar to Alipay — Chinese business entity, platform certification |
| **Integration modes** | JSAPI (in-WeChat), Native (QR code), H5 (mobile web), App |
| **Subscription** | WeChat Pay installments supported but less mature than Stripe |
| **Recommendation** | P3 — add after Alipay is stable |

### 4.4 Option D: Manual / Contact-Based (当前推荐)

| Dimension | Assessment |
|-----------|-----------|
| **How it works** | "申请试用" / "Contact Us" → manual email/Feishu → Boss manually provisions access |
| **Implementation** | Add a contact form or email link; no payment code needed |
| **Risk** | Zero financial/security risk |
| **User experience** | Friction — good for early validation, not scalable |
| **Business validation** | Confirms real demand before investing in payment integration |
| **Recommendation** | ✅ This is the right choice for Phase 1 |

### 4.5 Payment Recommendation

```
┌─────────────────────────────────────────────────────────┐
│ RECOMMENDED: Manual trial + Stripe for international    │
│                                                         │
│ Phase 1 (Trial): "Apply for Trial" / "Contact Us"       │
│ — no payment code. Manual provisioning.                 │
│                                                         │
│ Phase 3 (Real Payment):                                  │
│ — Primary: Stripe (international, recurring billing,    │
│   metered usage, best developer experience)             │
│ — Secondary: Alipay (domestic Chinese market only)      │
│ — Later: WeChat Pay (if domestic demand warrants)       │
│                                                         │
│ Rationale: AgentHR's initial market is likely           │
│ international developer/AI tooling; Stripe aligns       │
│ best. Add Alipay only when Chinese market is confirmed.  │
└─────────────────────────────────────────────────────────┘
```

---

## 5. Future Data Model Requirements

### 5.1 Models NOT yet in Prisma (Design Only)

These are identified as future needs. **Do NOT implement** until Boss Gate approves the corresponding phase.

```
┌──────────────────┬──────────────────────────────────────┐
│ Model            │ Purpose                              │
├──────────────────┼──────────────────────────────────────┤
│ Organization     │ Multi-tenant team/enterprise account │
│ Membership       │ User ↔ Organization role mapping     │
│ Subscription     │ Recurring billing plans              │
│ Invoice          │ Payment receipts and history         │
│ AuditLog         │ Security/compliance event tracking   │
│ ApiKey           │ Real API keys with scoped permissions│
└──────────────────┴──────────────────────────────────────┘
```

### 5.2 Existing Models to Evolve

| Model | Current | Future |
|-------|---------|--------|
| `User` | Has passwordHash, role, userType | Add `organizationId`, remove passwordHash if using external IdP |
| `Session` | 7-day cookie-based | Clerk/Auth.js managed; may be removable |
| `MockUser` | Used by purchase flow | Replace with real User references |
| `Purchase` | paymentProvider: 'mock' | paymentProvider: 'stripe' or 'alipay' |
| `PaymentTransaction` | tradeNoMock | Real transaction IDs from provider |

### 5.3 Migration Preconditions

Before any schema migration:
1. ✅ Neon credential rotation (P0 — see C6)
2. ✅ Database backup verified
3. ✅ Migration tested on staging branch first
4. ✅ Rollback plan documented and tested
5. ✅ Boss Gate approval for each migration

---

## 6. Security & Compliance Gates

### 6.1 Before Any Real Auth

- [ ] Neon credentials rotated
- [ ] Auth provider selected (Boss approval)
- [ ] Session security audit (CSRF, HttpOnly, Secure, SameSite)
- [ ] Rate limiting on auth endpoints
- [ ] Privacy policy link on sign-in pages
- [ ] Terms of service link on sign-in pages
- [ ] Data deletion/user export capability

### 6.2 Before Any Real Payment

- [ ] All preceding gates cleared
- [ ] Payment provider selected (Boss approval)
- [ ] Webhook secret stored ONLY in Vercel env vars (never in code/repo)
- [ ] Idempotency handling for all payment operations
- [ ] Refund workflow designed and tested
- [ ] Invoice/receipt generation
- [ ] Payment event audit log
- [ ] Integration tests with provider sandbox
- [ ] PCI compliance assessment (Stripe significantly reduces PCI scope)
- [ ] Error states for: network failure, provider outage, double charge, expired session

### 6.3 Webhook Secret Management

```
Principle: Webhook secrets NEVER touch source code or git history.

Implementation:
1. Generate secret in provider dashboard (Stripe/Alipay)
2. Add to Vercel env vars as sensitive (masked in logs)
3. Reference in code ONLY via process.env.WEBHOOK_SECRET
4. Rotate on same schedule as database credentials
5. Never log the secret value — log only "webhook verified" / "webhook verification failed"
```

---

## 7. Recommended Phased Roadmap

```
Phase 0: CURRENT — Public Commercial Demo
├── runtimeMode=mock, paymentMode=mock
├── Public demo at https://www.getagenthr.com
├── All data is demo seed data
└── No real customer interaction

Phase 1: TRIAL READINESS — No Real Auth/Payment
├── PRIORITY: Neon credential rotation ✅ (P0 — see C6)
├── Add "Apply for Trial" / "Contact Us" page
├── Manual account provisioning by Boss (email/manual DB)
├── Dashboard access for trial users via demo accounts
├── Still NO real auth — simple invite-link or demo account
├── Still NO real payment — all pricing stays "Demo"
├── GOAL: Test with 3-5 friendly seed users
└── Boss Gate: C8 → C9

Phase 2: REAL AUTH — Clerk Integration
├── PRE: Neon rotated, C8 complete
├── Integrate Clerk (recommended) or Auth.js
├── Remove mock login, demo bypass
├── Add real sign-in/sign-up/org-creation
├── Add admin role via Clerk metadata
├── Remove AGENTHR_DEMO_ADMIN_ENABLED bypass
├── Replace validateMockAuth() with real API key verification
├── GOAL: Real user accounts, no anonymous access
└── Boss Gate: C10

Phase 3: REAL PAYMENT — Stripe + Manual
├── PRE: Neon rotated, Auth live, C10 complete
├── Integrate Stripe for checkout
├── Replace mock purchase flow with Stripe Checkout
├── Webhook handling for payment events
├── Invoice/receipt generation
├── Add Alipay as secondary provider (if domestic demand)
├── GOAL: Accept real payments
└── Boss Gate: C11

Phase 4: PRODUCTION HARDENING
├── Monitoring (Sentry/Datadog)
├── Automated backups (Neon branching + Vercel cron)
├── Data retention policy
├── Privacy policy & ToS
├── Incident response runbook
├── Rate limiting & DDoS protection
├── Security audit (third-party)
├── GOAL: Production-ready for public launch
└── Boss Gate: C12
```

---

## 8. Boss Gates Summary

| Gate | Name | Dependency | Blocks |
|------|------|-----------|--------|
| **C8** | Neon Rotation | Boss approval | Phase 1 |
| **C9** | Trial/Contact Flow | C8 complete | Phase 1 |
| **C10** | Real Auth (Clerk) | C9 complete + Boss provider approval | Phase 2 |
| **C11** | Real Payment (Stripe) | C10 complete + Boss provider approval | Phase 3 |
| **C12** | Production Hardening | C11 complete | Phase 4 |

**Gate activation rule:** Each gate requires explicit Boss authorization before execution. No gate may be bypassed.

---

## 9. What Stays Mock (Indefinitely)

These functions remain mock/demo even after Auth and Payment go live:

| Function | Reason |
|----------|--------|
| Agent runtime execution | Real LLM calls are a separate business decision (C13+) |
| Agent package download delivery | Requires real file storage review (S3/R2) |
| Automated agent review | Requires ML pipeline and human-in-the-loop design |

---

## 10. Appendix: Current Infrastructure Dependencies

```
AgentHR (Vercel + Next.js)
├── Database: Neon PostgreSQL (staging)
│   └── Prisma ORM
├── Hosting: Vercel (Production)
│   └── Custom domain: www.getagenthr.com
├── DNS: Aliyun DNS
├── Auth: None (DIY mock — to be replaced)
├── Payment: None (mock — to be replaced)
├── Storage: Local filesystem (to be replaced)
└── Monitoring: None (to be added)
```

---

## 11. Design Document Metadata

```
Status:         DESIGN ONLY — NO IMPLEMENTATION
Author:         Claude (design), Boss (approval)
Created:        2026-07-02
Last updated:   2026-07-02
Review cadence: Before each Phase gate
Secrets:        NONE — this document contains no keys, tokens, or credentials
Next step:      Boss review → C8 Neon Rotation (when ready)
```

---

> **End of C7 Design Gate.** All recommendations are proposals — nothing is implemented until Boss approves the corresponding gate.
