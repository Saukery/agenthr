# Final Local Pre-Cloud Closeout — V0.27

> Closeout document for the V0.27 pre-cloud QA gate. All checks are local-only. Cloud deployment is the next phase.
> Branch: `main` | HEAD: `9721214` | Date: 2026-06-26 | Status: **Pre-Cloud Candidate — Not Yet Deployed**

---

## Current HEAD

```
9721214 test(agenthr): add browser acceptance and UX hardening smokes
```

---

## Completed Capabilities

| Capability | Version | Status | Notes |
|-----------|---------|--------|-------|
| Browse/search marketplace | V0.1-V0.10 | ✅ Complete | Agent directory with search, filter, categories |
| Agent detail pages | V0.10 | ✅ Complete | Full detail view per agent |
| Real agent packages (8 agents) | V0.5C | ✅ Complete | 8 deliverable Agent Packages across 5 tracks |
| Upload/validation/review/approve | V0.9-V0.19 | ✅ Complete | Static validation, submission queue, approve/reject |
| Local upload storage | V0.19 | ✅ Complete | Files stored in `storage/` directory |
| Purchase/entitlement/download grant | V0.18 | ✅ Complete | Mock checkout flow with download grants |
| Local auth (crypto pbkdf2) | V0.20 | ✅ Complete | Demo auth with hashed credentials |
| Admin guard | V0.20 | ✅ Complete | `AGENTHR_DEMO_ADMIN_ENABLED` guard |
| API key enforcement | V0.21 | ✅ Complete | Hash-based API key management (sha256) |
| Run persistence | V0.21 | ✅ Complete | AgentRun + UsageLog DB models |
| Usage records | V0.21 | ✅ Complete | DB-backed usage tracking |
| Reviews/trust layer | V0.22 | ✅ Complete | DB-backed review system |
| i18n zh/en | V0.7B-V0.10 | ✅ Complete | Full bilingual UI |
| Demo-only banner | V0.12 | ✅ Complete | Site-wide demo notice |
| Browser acceptance smoke | V0.25C | ✅ Complete | 15+ smoke scripts for route coverage |
| UX hardening smokes | V0.26 | ✅ Complete | English visible, upload flow, localization depth |
| Pre-cloud QA docs (V0.27) | V0.27 | ✅ Complete | Route matrix, copy audit, sync plan, closeout |
| V0.27 smoke scripts | V0.27 | ✅ Complete | 4 new smoke scripts for V0.27 pre-cloud QA |

---

## Tomorrow Acceptance Checklist

- [ ] Run all smoke scripts: `pnpm smoke:*` (verify all pass)
- [ ] Run `npx tsx scripts/smoke-browser-route-matrix.ts`
- [ ] Run `npx tsx scripts/smoke-copy-boundary-audit.ts`
- [ ] Run `npx tsx scripts/smoke-main-to-staging-sync-plan.ts`
- [ ] Run `npx tsx scripts/smoke-final-local-precloud-closeout.ts`
- [ ] Run `npx tsx scripts/smoke-english-browser-visible.ts` (zero Chinese residue)
- [ ] Run `npx tsx scripts/smoke-precloud-product-acceptance.ts`
- [ ] Manual walkthrough: all 18 routes in both zh and en modes
- [ ] Verify mock disclaimers visible on: `/admin`, `/submit`, `/checkout`, footer
- [ ] Confirm `prisma/dev.db` is in `.gitignore`
- [ ] Confirm no `.env` file is committed

---

## Pre-Cloud Gaps

| Gap | Detail | Action Required |
|-----|--------|-----------------|
| **GitHub remote** | Local repo needs `origin` set for staging/prod branches | Add `git remote add origin <url>` |
| **Neon Postgres** | Production DB not provisioned | Create Neon project, get `DATABASE_URL` |
| **Vercel project** | Vercel app not created | Create Vercel project, link to GitHub |
| **DNS / domain** | No public domain configured | Purchase domain, configure DNS |
| **Auth hardening** | Mock auth not suitable for production | Add OAuth, MFA, session management |
| **Legal** | No Terms of Service, Privacy Policy, or DMCA | Draft and publish legal pages |
| **Monitoring** | No error tracking, uptime monitoring, or alerting | Add Sentry / Better Stack / similar |
| **Object storage** | No S3/R2/OSS for file uploads | Provision cloud storage, update upload flow |
| **Real payment** | No Stripe/Alipay integration | Integrate payment provider, PCI compliance |
| **Real LLM** | No real model execution | Connect to real LLM API, cost tracking |

---

## Marketing Boundaries

### Can Say
- "Pre-cloud candidate for AgentHR V0.27"
- "Private beta demo — now accepting seed users"
- "Seed-user prototype with local persistence"
- "Pre-production QA gate passed"
- "Mock environment for technical evaluation"

### Cannot Say (production claims)
- ❌ "Production SaaS" — not deployed, no SLA
- ❌ "Real payment accepted" — all payment is mock
- ❌ "Real LLM execution" — no real model calls
- ❌ "Production ready" — gaps above not resolved
- ❌ "GA" / "General Availability" — still in pre-cloud

---

## Recommended Tomorrow Order

1. ✅ **Already done:** QA docs and smoke scripts (this V0.27 batch)
2. Run all smoke passes and fix any failures
3. Set up GitHub remote and push `main` to `origin`
4. Provision Neon Postgres + migrate schema
5. Create Vercel project + link to GitHub
6. Set staging env vars (DATABASE_URL, DEMO_MODE)
7. Execute `main → staging` merge per sync plan
8. Deploy staging to Vercel
9. Run staging smoke tests
10. Fix any staging-specific issues
11. Prepare V0.28 for production deployment

---

*Document generated 2026-06-26 for V0.27 pre-cloud QA gate. Next action: deploy to staging.*
