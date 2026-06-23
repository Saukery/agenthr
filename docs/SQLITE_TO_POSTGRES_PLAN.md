# SQLite to PostgreSQL Migration Plan

## Current State

- **V0.6 uses SQLite** via Prisma for local development and demo.
- SQLite file: `prisma/dev.db`.
- SQLite is suitable for single-user local dev and small-scale demo.

## Why Postgres for Production

| Feature | SQLite | PostgreSQL |
|---------|--------|------------|
| Concurrent writes | Single-writer only | Full MVCC, many concurrent writers |
| Backups | File copy (risk of corruption) | pg_dump, WAL archiving, point-in-time recovery |
| Replication | None | Streaming replication, logical replication |
| Scalability | Single machine | Horizontal read scaling with replicas |
| Row-level security | No | Yes |
| JSON support | Basic | Full JSONB with indexing |
| Connection pooling | Not needed | PgBouncer / connection poolers |

## Prisma Switch

The Prisma schema (`prisma/schema.prisma`) already uses `provider = "sqlite"` in the datasource block. To switch:

1. **Change provider** in `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"  // was "sqlite"
  url      = env("DATABASE_URL")
}
```

2. **Set DATABASE_URL** in `.env`:

```
DATABASE_URL="postgresql://user:password@host:5432/agenthr?schema=public"
```

## Enum/String Compatibility

AgentHR uses **String fields** for statuses, risk levels, roles, and industries — not Prisma enums. This means:

- No enum type mismatch between SQLite and Postgres.
- Data migration is a straightforward transfer of string values.
- No schema changes needed for status fields.

## Migration Steps

```bash
# Development (create migration files)
npx prisma migrate dev --name init_postgres

# Production (apply migrations)
npx prisma migrate deploy

# Seed data (works identically on Postgres)
pnpm db:seed
```

## File Storage

- Agent package files, uploads, and downloads stay in **filesystem** or **object storage** (S3-compatible).
- The database stores only file paths and metadata, not the files themselves.
- This separation simplifies Postgres migration — no blob migration needed.

## Note

**V0.6 does NOT include the actual Postgres migration.** This document is a preparatory plan for the next phase. The Postgres switch will be executed when the project moves to production deployment.
