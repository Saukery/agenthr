# Neon Postgres Migration Plan

> Migration plan for moving from local SQLite demo to Neon Postgres demo.
> This is a **reference document** — actual migration steps are executed manually.
> Local SQLite development remains unchanged.

---

## 1. Current State

```prisma
// prisma/schema.prisma (current)
datasource db {
  provider = "sqlite"
  url      = "file:./dev.db"
}
```

- Local SQLite file: `prisma/dev.db`
- Covered by `.gitignore` (`*.db`)
- Works for single-user local development

## 2. Target State

```prisma
// prisma/schema.prisma (Neon Postgres)
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

- Neon Postgres database (cloud-hosted)
- `DATABASE_URL` set as Vercel environment variable
- Supports concurrent access, serverless deployment, production-like demo

## 3. Why Can't Just Swap DATABASE_URL?

| Issue | Detail |
|-------|--------|
| **Schema provider** | Prisma's `provider` field must change from `"sqlite"` to `"postgresql"` — swapping only the URL fails because Prisma validates the provider against the URL scheme |
| **Type differences** | SQLite has no native `DateTime`, `Float` (uses `REAL`), `Boolean` (uses `INTEGER 0/1`), or `Enum` — some types require different mappings or explicit handling |
| **No auto-migration** | `prisma/dev.db` is a binary SQLite file — it cannot be migrated to Postgres. A fresh migration must be generated from the schema |
| **Foreign key behavior** | SQLite allows `PRAGMA foreign_keys = OFF` by default. Postgres enforces FK constraints strictly — missing parent rows cause migration or query failures |
| **Connection string** | Neon requires `sslmode=require`, connection pooling params, and `directUrl` for Prisma migrate to bypass PgBouncer |
| **Migrations engine** | Prisma uses different migration engines for SQLite vs Postgres — the `prisma/migrations` directory is not interchangeable |

## 4. Strategy

- **Keep SQLite for local development** — no changes to local workflow
- **Document Postgres migration path** — executed when deploying to Neon
- **Prisma schema provider change** is the key gate — cannot be shared between SQLite and Postgres in a single schema file
- **Separate migration workflow** for each environment

### Dual-Environment Approach

| Environment | Provider | DATABASE_URL | How to set |
|-------------|----------|--------------|------------|
| Local dev | `sqlite` | `file:./dev.db` | `.env` file (unchanged) |
| Neon demo | `postgresql` | Neon connection string | Vercel env vars |

Note: The schema file cannot serve both simultaneously. The `provider` field is static. Migration steps must include changing `provider` before deployment.

## 5. Migration Steps (Manual — Execute When Deploying)

### Step 1: Create Neon Project

```bash
# 1. Sign in to https://console.neon.tech
# 2. Create a new project
# 3. Copy the connection string:
#    DATABASE_URL="postgresql://user:password@ep-xxxx.us-east-1.aws.neon.tech/neondb?sslmode=require"
# 4. Note: Free Tier includes 0.5 GB storage, 10 simultaneous connections
```

### Step 2: Change Schema Provider

In `prisma/schema.prisma`, update the datasource block:

```diff
 datasource db {
-  provider = "sqlite"
-  url      = "file:./dev.db"
+  provider = "postgresql"
+  url      = env("DATABASE_URL")
 }
```

### Step 3: Add `directUrl` for Prisma Migrate

Neon uses PgBouncer for connection pooling, which is incompatible with Prisma Migrate's direct SQL execution. Add a `directUrl` field to bypass the pooler:

```prisma
datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")       // Pooled connection (Vercel)
  directUrl = env("DATABASE_URL_DIRECT") // Direct connection (migrations)
}
```

Set `DATABASE_URL_DIRECT` in your environment to the same connection string but without pooler params.

### Step 4: Generate Migration

```bash
# Point to Neon (not local dev.db)
export DATABASE_URL="postgresql://..."
export DATABASE_URL_DIRECT="postgresql://..."

# Generate initial migration
npx prisma migrate dev --name init
```

This creates the `prisma/migrations/` directory with a Postgres-compatible migration.

### Step 5: Deploy Migration (Vercel)

```bash
# On Vercel, Prisma Migrate uses:
npx prisma migrate deploy

# Also run on first deploy:
npx prisma generate
```

Ensure `DATABASE_URL` and `DATABASE_URL_DIRECT` are set in Vercel project environment variables.

### Step 6: Seed Demo Data

```bash
# Seed into Neon database
pnpm db:seed
```

### Step 7: Verify Key Routes

| Route | What to check |
|-------|--------------|
| `/agents` | Agent catalog loads all agents |
| `/submit/upload` | Upload form renders, packages can be uploaded |
| `/admin/submissions` | Submission list loads (if admin page exists) |

## 6. Rollback

If migration fails or causes issues:

1. **Revert schema provider** back to `"sqlite"` and `url = "file:./dev.db"`
2. **Redeploy previous Vercel build** (rollback to last working deployment in Vercel dashboard)
3. **Disable write endpoints** temporarily to prevent data loss during rollback window
4. **Delete Neon project** to avoid ongoing costs

## 7. Risks

| Risk | Impact | Mitigation |
|------|--------|-----------|
| SQLite vs Postgres type differences | Migration may fail or produce incorrect data | Review Prisma migration output, test seed data |
| ID field compatibility | Both use `String @id @default(cuid())` — compatible | No change needed |
| Default value handling | `@default(now())` works on both — compatible | Verify after migration |
| JSON fields | SQLite stores JSON as TEXT; Postgres has native JSONB | Current schema uses `String` for JSON — compatible |
| Relation/FK behavior | Postgres enforces FK constraints strictly | Ensure seed data respects all FK references |
| Local dev.db data | SQLite binary file cannot be ported to Postgres | Re-seed; no attempt to port dev.db |
| Admin endpoint exposure | Deployed demo may expose admin features publicly | Add admin IP whitelist or disable admin write before public demo |
| Connection pooling | Prisma Migrate fails through pooled Neon connection | Use `directUrl` to bypass pooler |
| Schema divergence | Local SQLite and Neon Postgres schemas drift | Keep schema in sync manually |

## 8. Security: DO NOT Commit

```
# These are already in .gitignore:
*.db
*.db-journal
.env
.env.*

# But verify before deployment:
git status   # confirm no .env, no dev.db staged
```

- `prisma/dev.db` must **NEVER** be committed
- `DATABASE_URL` must **NEVER** be committed in `.env`
- Neon connection strings should only exist in Vercel environment variables or a local `.env` that is gitignored

## 9. Draft Schema: prisma/schema.postgres.prisma

A Postgres-compatible schema draft has been created as a separate file to preserve local SQLite development:

```
prisma/
  schema.prisma             # SQLite — local development (unchanged)
  schema.postgres.prisma    # Postgres — Neon demo draft
  postgres-migrations/
    000_init_postgres.sql   # Initial migration SQL (generated from schema.postgres.prisma)
```

### Purpose

- `schema.postgres.prisma` mirrors the main schema with `provider = "postgresql"` and `env("DATABASE_URL")`
- Includes `directUrl = env("DIRECT_URL")` for Prisma Migrate compatibility with Neon's PgBouncer
- Never used for local development — local SQLite workflow is unchanged
- Serves as the reference schema for Neon deployment

### Migration SQL Draft

- Path: `prisma/postgres-migrations/000_init_postgres.sql`
- Contains all `CREATE TABLE`, `CREATE INDEX`, `ALTER TABLE ... ADD FOREIGN KEY` statements
- Generated from `schema.postgres.prisma` using Prisma's `migrate diff` or manual translation
- Stored alongside the Postgres schema draft for review before deployment

### Key Differences from SQLite Schema

| Aspect | SQLite (schema.prisma) | Postgres (schema.postgres.prisma) |
|--------|----------------------|-----------------------------------|
| `provider` | `sqlite` | `postgresql` |
| `url` | `"file:./dev.db"` | `env("DATABASE_URL")` |
| `directUrl` | Not used | `env("DIRECT_URL")` |
| Migration path | `prisma/migrations/` (auto-generated) | `prisma/postgres-migrations/` (draft) |

## 10. Safe Deployment Order

When deploying to Neon, execute steps in this order:

1. **Create Neon project** — via Neon Console (free tier, 0.5 GB)
2. **Set DATABASE_URL** — as Vercel environment variable (never committed)
3. **Review migration SQL** — inspect `prisma/postgres-migrations/000_init_postgres.sql` for correctness
4. **Generate Prisma client** — `prisma generate --schema=prisma/schema.postgres.prisma`
5. **Migrate deploy** — `prisma migrate deploy` against Neon (via directUrl)
6. **Seed demo data** — `AGENTHR_SEED_WRITE=1 pnpm seed:neon-demo` (dry-run first)
7. **Deploy to Vercel** — with DATABASE_URL and DIRECT_URL env vars set
8. **Update DNS** — point domain to Vercel deployment

### Pre-Deployment Checklist

- [ ] Neon project created and accessible
- [ ] DATABASE_URL set in Vercel (not committed)
- [ ] DIRECT_URL set in Vercel (not committed)
- [ ] Migration SQL reviewed
- [ ] Dry-run seed executed (no errors)
- [ ] Admin endpoints protected or disabled

## 11. Task Scope Notes

This document and associated files were prepared with the following constraints:

- **No connection to real Neon** — no Neon project was created, no connection string was generated
- **No DNS modification** — no domain records were changed
- **No secrets committed** — no .env files, connection strings, API keys, or tokens were committed
- **No schema swap** — main `prisma/schema.prisma` remains SQLite; local demo is unaffected
- **No production deployment** — this is a reference document and draft only
- **No real user data** — all seed data is demo-only

### Admin Protection Requirement

Before Neon go-live, the following admin protections must be implemented:

- Review and gate admin endpoints (`/admin/*`) — add authentication or IP whitelist
- Disable admin write operations if the demo is publicly accessible
- Consider adding a read-only mode for the demo deployment
- Ensure no real admin credentials are exposed through the demo
