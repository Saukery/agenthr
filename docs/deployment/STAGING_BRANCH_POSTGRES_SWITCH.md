# Staging Branch — Postgres Schema Switch

## Purpose

The `staging/vercel-neon-demo` branch is the deployment-ready branch for Vercel + Neon preview/staging. It uses the Postgres schema (`schema.postgres.prisma`) as the primary Prisma schema.

## Branches

| Branch | Schema | Database | Use |
|--------|--------|----------|-----|
| `main` | `sqlite` (dev.db) | Local SQLite | Local development, smoke tests |
| `staging/vercel-neon-demo` | `postgresql` (DATABASE_URL) | Neon Postgres | Vercel preview/staging deploy |

## Files

| File | Purpose |
|------|---------|
| `prisma/schema.prisma` | Active schema — postgresql on staging branch |
| `prisma/schema.sqlite.backup.prisma` | SQLite reference backup |
| `prisma/schema.postgres.prisma` | Postgres schema draft (same as staging's active schema) |
| `prisma/postgres-migrations/000_init_postgres.sql` | Generated migration SQL |

## Rules

1. **NEVER** modify main branch schema to postgres — main stays SQLite for local dev
2. Vercel should deploy from `staging/vercel-neon-demo` branch
3. DATABASE_URL goes in Vercel env vars only, never in git
4. Do NOT run `prisma migrate reset` on staging — use `migrate deploy` or the generated SQL
5. Local dev continues on `main` branch with SQLite
6. After staging verification, merge strategy changes to main as documentation, not as schema switch

## Deploy Steps

See `docs/deployment/V0.15_NEON_VERCEL_STAGING_RUNBOOK.md` for full steps.

Quick reference:
1. Neon: create project, copy DATABASE_URL
2. Vercel: import repo, select `staging/vercel-neon-demo` branch
3. Env: set DATABASE_URL, AGENTHR_DEMO_MODE=true
4. Build: `pnpm build` (Vercel handles this)
5. Seed: `AGENTHR_SEED_WRITE=1 pnpm seed:neon-demo`
6. Verify: browser checklist from runbook
7. Protect: Vercel Password Protection on /admin/*

## Safety

- No DATABASE_URL committed to git
- No .env committed
- No dev.db committed
- No real user data in seed
- Admin routes protected before public exposure
