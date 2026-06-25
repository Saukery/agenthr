# Neon Demo Seed Plan

> Plan for seeding demo data into Neon Postgres after migration.
> This document describes what data is needed and how to seed it safely.
> No seed script is implemented in this task — docs only.

---

## 1. Why Seed Data is Needed

After migrating to Neon Postgres, the database starts empty. The demo requires base data to function:

- **Sample agents** — for browsing in `/agents` catalog
- **Demo creator account** — for testing `/submit/upload`
- **Demo submissions** — for testing `/admin/submissions`
- **Approved user-uploaded sample** — for testing download flows
- **Demo admin warning** — placeholder alert for admin page

## 2. Data Requirements

### Sample Agents

All 58 existing mock agents from `prisma/seed.ts`, including:
- Role, Industry, RiskLevel, Tool reference data
- Agent-AgentTool mappings (many-to-many)
- Real package metadata (`sourceType`, `packagePath`)

### Demo Creator

A single creator account with:
- `name: "Demo Creator"`
- `handle: "demo-creator"`
- `verified: true`

### Demo Submissions

- 2-3 submissions by the demo creator
- Mix of statuses: `APPROVED`, `NEEDS_REVIEW`, `DRAFT`
- Associated `ValidationIssue`, `ReviewDecision` records

### Approved User-Uploaded Sample

- One `UploadedPackage` record representing a successfully uploaded package
- Associated `PackageArtifact` records

### Demo Admin Warning

- An awareness marker in the admin UI (handled in frontend code, not seed data)
- Consider adding a `ReviewDecision` or system notice record if applicable

## 3. What Seed Must NOT Contain

- ❌ Real user data (emails, names, credentials)
- ❌ Secrets, API keys, tokens
- ❌ Production-sensitive information
- ❌ Real payment credentials or transaction records
- ❌ Personal identifiable information (PII)

## 4. Implementation Approaches

### Option A: Reuse `prisma/seed.ts` (Recommended)

The existing `prisma/seed.ts` already creates:
- 4 reference categories (roles, industries, risk levels, tools)
- 58 agent records with tags
- Demo creator + submissions
- Helper data for testing

**Usage:**
```bash
# Point to Neon, then run seed
export DATABASE_URL="postgresql://..."
pnpm db:seed
```

**Pros:**
- Zero new code
- Already tested and maintained
- Handles all FK constraints and relations

**Cons:**
- May create data not needed for demo (review if any records are demo-inappropriate)
- Runs all seeds including payments/test data — verify none contain secrets

### Option B: Create `scripts/seed-neon-demo.ts` (Alternative)

A dedicated script with:
- Minimal subset of seed data
- Explicit safety checks
- No payment/test-only records

**Pros:**
- Cleaner, demo-focused
- Safer (no accidental secret exposure)

**Cons:**
- New code to maintain
- Duplicates logic from `prisma/seed.ts`
- Must be kept in sync with schema changes

### Recommendation

**Use Option A (reuse `prisma/seed.ts`).**

The existing seed script is comprehensive, well-tested, and contains no real secrets or credentials. Running it against Neon produces all data the demo needs. A separate script would duplicate effort and risk falling out of sync.

## 5. Seed Safety Rules

### Dry-Run Check

Before seeding, verify that `DATABASE_URL` is set:

```bash
if [ -z "$DATABASE_URL" ]; then
  echo "ERROR: DATABASE_URL is not set"
  exit 1
fi
```

### Never Print DATABASE_URL

The seed script must never log, echo, or print the `DATABASE_URL` value. Connection strings contain credentials.

### Don't Drop Existing Data (Unless Asked)

- Default behavior: seed appends or upserts data
- To reset: `npx prisma migrate reset` (drops all data and re-applies migrations)
- Only use `--reset` flag when explicitly intended

### Verification After Seeding

```bash
# Quick sanity checks
npx prisma studio               # browse data manually
# Or query via API:
curl https://demo.agenthr.ai/agents | head -20
```

## 6. Execution Workflow

```bash
# 1. Verify DATABASE_URL is set to Neon
echo "DATABASE_URL is set: $([ -n "$DATABASE_URL" ] && echo YES || echo NO)"

# 2. Run seed
pnpm db:seed

# 3. Verify key entities
echo "Seed complete — verify in Prisma Studio or via API"
```

## 7. No Implementation in This Task

This document is a **plan only**. No seed script is created or modified.

The existing `prisma/seed.ts` will be used for Neon seeding when migration is executed. If a dedicated demo seed script is needed later, create `scripts/seed-neon-demo.ts` following Option B, with safety checks as described above.

To avoid risk to the local `prisma/dev.db`, no script changes are made in this task.

## 8. Implemented: scripts/seed-neon-demo.ts

A dedicated dry-run demo seed script has been created at `scripts/seed-neon-demo.ts`.

### Behavior

| Mode | Trigger | Action |
|------|---------|--------|
| **Dry-run (default)** | `pnpm seed:neon-demo` | Prints what would be created; no database writes |
| **Write** | `AGENTHR_SEED_WRITE=1 pnpm seed:neon-demo` | Writes to database at DATABASE_URL |

### Safety Guards

- Default mode is dry-run only — no database interaction
- Requires `DATABASE_URL` to be set AND start with `postgres://` or `postgresql://` for write mode
- Requires `AGENTHR_SEED_WRITE=1` environment variable for write mode
- The script NEVER prints or logs the value of `DATABASE_URL`
- Clean exit codes: 0 = success (dry-run or write), non-zero = error

### Seed Data

- 1 demo creator: "AgentHR Demo Developer" (handle: `agenthr-demo-dev`)
- 3 demo submissions with varying statuses:
  - `APPROVED` — "Customer Support Agent v2" (with ReviewDecision)
  - `NEEDS_REVIEW` — "Code Review Assistant" (with ValidationIssues)
  - `REJECTED` — "System Command Executor" (with Blocker issues, ReviewDecision)
- No real user data, no secrets, no credentials

### Usage

```bash
# Dry run (default, safe)
pnpm seed:neon-demo

# Write to Neon (requires proper setup)
AGENTHR_SEED_WRITE=1 pnpm seed:neon-demo
```

### Prerequisite for Write Mode

The Prisma client must be generated from the Postgres schema before writing:

```bash
prisma generate --schema=prisma/schema.postgres.prisma
```
