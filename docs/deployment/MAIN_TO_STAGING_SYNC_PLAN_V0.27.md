# Main → Staging Sync Plan — V0.27

> Pre-cloud deployment planning document. This is a **plan document only** — no git merge, push, or deploy is executed as part of this plan.
> Branch: `main` | HEAD: `9721214` | Status: **Plan Document Only**

---

## Current State

| Component | Status |
|-----------|--------|
| **main branch** | HEAD `9721214` — latest V0.27 pre-cloud candidate |
| **staging branch** | May be behind `main`. Needs manual verification before sync. |
| **staging environment** | Vercel + Neon Postgres (vercel-neon-demo) |
| **local dev** | SQLite (`prisma/dev.db`) — NOT compatible with staging |
| **Documentation** | `docs/deployment/VERCEL_NEON_DEMO_DEPLOY_PLAN.md`, `NEON_POSTGRES_MIGRATION_PLAN.md` |

---

## Sync Strategy

```bash
git checkout staging
git merge main --no-ff
# Resolve any conflicts manually
# Verify Postgres schema alignment
```

### Why `--no-ff`?
- Preserves a visible merge commit in staging history
- Makes rollback explicit: `git revert <merge-commit-hash>`
- Maintains clear branch topology for future cherry-picks

---

## Postgres Schema Preservation Rules

> ⚠️ CRITICAL: Do NOT overwrite the Neon Postgres schema with SQLite dev schema.

| Rule | Detail |
|------|--------|
| **1. Never push `prisma/dev.db`** | This file must remain gitignored and local-only |
| **2. Do not run `prisma db push` against Neon** | Use `prisma migrate deploy` for production schema changes |
| **3. Verify `DATABASE_URL`** | Staging env must point to Neon Postgres, NOT local SQLite |
| **4. Migration files** | New migrations (if any) must be created from Postgres-compatible schema |
| **5. Seed data** | Use `tsx scripts/seed-neon-demo.ts` (not `prisma db seed`) for staging |
| **6. Schema diff check** | Run `prisma migrate diff` between local SQLite and staging Postgres before merge |

---

## Staging-Specific Checks

- [ ] Staging env `DATABASE_URL` points to Neon Postgres
- [ ] `NEXT_PUBLIC_DEMO_MODE=true` is set in staging env vars
- [ ] Vercel build succeeds with Neon Postgres connection
- [ ] All smoke scripts pass against staging URLs
- [ ] Admin routes protected by mock auth on staging
- [ ] Demo banner visible on staging
- [ ] No real payment processing enabled on staging

---

## Rollback Plan

| Scenario | Action |
|----------|--------|
| Merge conflict | Resolve manually, favor `main` for feature files, favor `staging` for env config |
| Staging deploy fails | `git revert <merge-commit>` on staging branch, redeploy previous staging commit |
| Postgres schema mismatch | Roll back merge, create migration file, re-merge |
| Smoke tests fail on staging | Roll back merge, fix issues on main, re-sync |
| Staging shows prod data leak | Immediate rollback + DATABASE_URL rotation |

---

## Not Executing

This document **does not authorize**:

| Operation | Status |
|-----------|--------|
| `git merge main --no-ff` | ❌ NOT EXECUTED — plan only |
| `git push origin staging` | ❌ NOT EXECUTED — plan only |
| Vercel deploy trigger | ❌ NOT EXECUTED — plan only |
| Neon schema migration | ❌ NOT EXECUTED — plan only |
| `DATABASE_URL` value in commit | ❌ NOT COMMITTED — env-only |
| Any `--force` push | ❌ NEVER — strict block |

---

*Document generated 2026-06-26 for V0.27 pre-cloud QA gate. Not an execution order.*
