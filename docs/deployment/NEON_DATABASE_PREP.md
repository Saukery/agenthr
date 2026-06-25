# Neon Database Preparation

> Strategy for migrating from local SQLite to Neon Postgres for demo deployment.
> Current: `datasource db { provider = "sqlite", url = "file:./dev.db" }`
> Target: `datasource db { provider = "postgresql", url = env("DATABASE_URL") }`

---

## 1. Current State

The project uses SQLite via Prisma for local development:

```prisma
// prisma/schema.prisma (line 5-8)
datasource db {
  provider = "sqlite"
  url      = "file:./dev.db"
}
```

- `prisma/dev.db` is the local SQLite database file
- Already covered by `.gitignore` (`*.db`)
- No need to commit `dev.db` to git

---

## 2. Migration to Neon (Postgres)

### 2.1 Change Prisma Schema

Update `prisma/schema.prisma`:

```diff
 datasource db {
-  provider = "sqlite"
-  url      = "file:./dev.db"
+  provider = "postgresql"
+  url      = env("DATABASE_URL")
 }
```

### 2.2 Set DATABASE_URL

```bash
# Local demo (SQLite) — keep in .env for now
DATABASE_URL="file:./dev.db"

# Neon deployment (Postgres)
# Set in Vercel environment variables, NOT in .env
DATABASE_URL="postgresql://alex:xxxx@ep-xxxx.us-east-1.aws.neon.tech/neondb?sslmode=require"
```

### 2.3 Run Migration

```bash
# Generate Prisma client
pnpm db:generate

# Push schema to Neon (requires DATABASE_URL set to Neon)
export DATABASE_URL="postgresql://..."
npx prisma db push

# Or use migration:
npx prisma migrate dev --name init
npx prisma migrate deploy
```

### 2.4 Re-seed

```bash
# Seed the Neon database
pnpm db:seed
```

---

## 3. Schema Compatibility Notes

The current schema uses only Prisma scalar types and is **fully compatible** with Postgres:

| SQLite | Postgres (Neon) | Status |
|--------|----------------|--------|
| `String @id @default(cuid())` | Same | OK |
| `DateTime @default(now())` | Same | OK |
| `Int` | Same | OK |
| `Float` | `Float` (double precision) | OK |
| `Boolean` | Same | OK |
| `@unique` | Same | OK |
| `@relation` | Same | OK |
| JSON strings (stored as `String`) | Same | OK |

No breaking schema changes are required.

---

## 4. Dual-Environment Strategy

Keep the project working in both environments:

```
Local dev:     DATABASE_URL="file:./dev.db"   (SQLite, no change)
Deployed demo: DATABASE_URL="postgresql://..." (Neon, set in Vercel)
```

### Rules:

1. **Never commit** `prisma/dev.db` or any `*.db` file (already in `.gitignore`)
2. **Never commit** `.env` with the Neon connection string
3. The Prisma schema file should use `env("DATABASE_URL")` so it works for both via the env var
4. Local SQLite and Neon can diverge -- keep seed data in sync via `prisma/seed.ts`

### Workflow:

```bash
# Local development (SQLite)
cp .env.example .env   # DATABASE_URL=file:./dev.db
pnpm db:push
pnpm db:seed
pnpm dev

# Deploy to Neon
export DATABASE_URL="postgresql://..."
pnpm db:push
pnpm db:seed
vercel --prod
```

---

## 5. Postgres-Specific Considerations

### 5.1 Connection String

Neon requires `sslmode=require`:

```bash
DATABASE_URL="postgresql://user:password@ep-xxxx.us-east-1.aws.neon.tech/neondb?sslmode=require"
```

### 5.2 Connection Pooling

Neon Free Tier supports up to 10 simultaneous connections. For Vercel serverless:

```bash
# Use pooled connection string
DATABASE_URL="postgresql://user:password@ep-xxxx.us-east-1.aws.neon.tech/neondb?sslmode=require&pool_timeout=10&connection_limit=5"
```

### 5.3 Prisma + Serverless

For production, consider using `@prisma/extension-accelerate` or `pgBouncer` for connection pooling.

---

## 6. DO NOT Commit

```
# .gitignore already covers:
*.db
*.db-journal
.env
.env.*
!.env.example
```

**Before committing, always verify:**

```bash
git status
# Ensure no .env, *.db, or *.db-journal files are staged
```

---

## 7. Migration Plan Summary

| Step | Action | When |
|------|--------|------|
| 1 | Update Prisma schema to use `env("DATABASE_URL")` | Before first Neon deploy |
| 2 | Create Neon project, get connection string | Before first Neon deploy |
| 3 | Set `DATABASE_URL` in Vercel env vars | During deploy setup |
| 4 | Run `prisma db push` against Neon | First deploy |
| 5 | Run `prisma db seed` against Neon | First deploy |
| 6 | Verify all routes work with Postgres | Post-deploy |
| 7 | Keep local `DATABASE_URL` as SQLite for dev | Ongoing |
