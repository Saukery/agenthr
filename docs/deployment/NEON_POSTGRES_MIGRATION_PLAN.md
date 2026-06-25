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
