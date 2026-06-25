# Boss Staging Deploy Checklist — V0.15

> Short checklist for the Boss before, during, and after staging deployment.
> Full details in `V0.15_NEON_VERCEL_STAGING_RUNBOOK.md`.

---

## Pre-Deploy

- [ ] **Neon project created** (Free Tier, `agenthr-staging`)
- [ ] **DATABASE_URL saved outside git** (password manager, not `.env`)
- [ ] **DIRECT_URL saved outside git** (password manager, not `.env`)
- [ ] **Vercel project imported** from GitHub
- [ ] **Staging branch created** (`staging/neon-deploy`)
- [ ] **Schema swapped** on staging branch (`schema.postgres.prisma` copied to `schema.prisma`)
- [ ] **Migration SQL reviewed** (`prisma/postgres-migrations/000_init_postgres.sql`)
- [ ] **Database initialized** (SQL applied to Neon)
- [ ] **Seed data loaded** (dry-run first, then `AGENTHR_SEED_WRITE=1 pnpm seed:neon-demo`)
- [ ] **All existing smoke scripts pass** (run `pnpm verify` and check)

## Environment Variables (Vercel)

- [ ] `DATABASE_URL` configured (Neon pooled)
- [ ] `DIRECT_URL` configured (Neon direct)
- [ ] `NEXT_PUBLIC_SITE_URL` set to preview URL
- [ ] `AGENTHR_DEMO_MODE=true`
- [ ] `AGENTHR_DEMO_ADMIN_ENABLED=false`

## Staging Deploy

- [ ] **Staging deploy created** (preview, NOT production)
- [ ] **getagenthr.com NOT bound** (using Vercel preview domain only)
- [ ] **Build succeeds** (no TS errors, no schema errors)

## Browser Verification (10 items)

- [ ] `/` — Home page loads
- [ ] `/agents` — Agents catalog renders
- [ ] `/submit` — Submit page renders
- [ ] `/submit/upload` — Upload form renders
- [ ] `/admin` — Admin page (read-only)
- [ ] `/admin/submissions` — Submissions list
- [ ] `/developers` — Developers page
- [ ] `/docs/faq` — FAQ page
- [ ] English mode works
- [ ] Chinese mode works
- [ ] Demo-only banner visible on all pages
- [ ] Admin warning visible
- [ ] No real payment / LLM / login present

## Security

- [ ] **No secrets in git** (confirmed via `git status` and `git diff --cached --name-only`)
- [ ] **No `.env` staged** (even `.env.example` is fine, but no real `.env`)
- [ ] **No `prisma/dev.db` staged** (gitignored)
- [ ] **No real API keys exposed** (no OpenAI, Stripe, Alipay live keys)
- [ ] **Admin protection configured** (Vercel Password Protection or middleware gate)

## Post-Deploy

- [ ] Preview URL recorded and shared with team
- [ ] Go/No-Go evaluation complete per runbook Section 12
- [ ] **Decision made:** promote to production or iterate?

---

## Quick Commands

```bash
# Deploy preview (NOT production)
vercel

# Check staged files
git diff --cached --name-only

# Seed dry run
pnpm seed:neon-demo

# Seed write
AGENTHR_SEED_WRITE=1 pnpm seed:neon-demo

# Rollback if needed
vercel rollback
```
