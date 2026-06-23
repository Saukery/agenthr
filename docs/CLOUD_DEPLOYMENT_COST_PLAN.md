# Cloud Deployment Cost Plan — AgentHR V0.5A

## Status

**V0.5A: Local development only.** No cloud deployment. This document compares options for V0.6 (demo server) and V0.7 (production).

## Deployment Tiers

| Tier | Purpose | Monthly Cost Range | Users |
|------|---------|-------------------|-------|
| Local dev | Development + testing | $0 | 1 developer |
| Demo server | Client demo + seed users | $5-15/mo | 5-20 users |
| Production | Public launch | $30-100+/mo | 100+ users |

## Tech Stack Requirements

| Component | Current (V0.5A) | V0.6+ Target |
|-----------|-----------------|-------------|
| Framework | Next.js 14 | Next.js 14 |
| Database | SQLite (local file) | Postgres (cloud) |
| Storage | Local filesystem | Cloud storage |
| Auth | Mock (none) | Auth0 / NextAuth |

## Option 1: Vercel Hobby (Free)

| Aspect | Detail |
|--------|--------|
| Cost | $0/mo (free tier) |
| Compute | 100h serverless function execution / mo |
| Bandwidth | 100 GB / mo |
| Edge | Global CDN included |
| Database | **Not included** — separate Postgres needed |
| Storage | **Not included** — need separate solution |
| Limits | 12 serverless function max duration (10s) |
| Best for | Static demo / landing page only |

**Verdict:** Free but insufficient for real payment backend. Serverless timeout (10s) is too short for Alipay notify processing. No persistent storage.

## Option 2: Vercel Pro + Neon Postgres ($25-35/mo)

| Service | Cost | Notes |
|---------|------|-------|
| Vercel Pro | $20/mo | 1000h compute, 1TB bandwidth |
| Neon Postgres (Scale) | $0-15/mo | Free tier: 0.5GB, paid: 1GB+ |
| **Total** | **$20-35/mo** | |

**Better than Option 1** — but still limited by serverless function timeout for payment callbacks.

## Option 3: Tencent Cloud Lighthouse (Lightweight Server)

| Plan | CPU | RAM | Disk | Bandwidth | Monthly Cost (CNY) |
|------|-----|-----|------|-----------|-------------------|
| Lite (24 CNY) | 1 vCPU | 1 GB | 25 GB SSD | 1 TB / 3 Mbps | ~$3.50 |
| Base (34 CNY) | 1 vCPU | 2 GB | 40 GB SSD | 1 TB / 4 Mbps | ~$5 |
| Pro (74 CNY) | 2 vCPU | 4 GB | 60 GB SSD | 1 TB / 5 Mbps | ~$10 |

**Pros:** Full server control, long-running processes, easy Docker deployment.
**Cons:** No CDN built-in, manual SSL/cert management, China ICP license needed for custom domain.

## Option 4: Aliyun Lightweight Server

| Plan | CPU | RAM | Disk | Bandwidth | Monthly Cost (CNY) |
|------|-----|-----|------|-----------|-------------------|
| Lite (24 CNY) | 1 vCPU | 0.5 GB | 20 GB | 1 TB / 3 Mbps | ~$3.50 |
| Base (34 CNY) | 1 vCPU | 1 GB | 25 GB | 1 TB / 3 Mbps | ~$5 |
| Pro (68 CNY) | 2 vCPU | 2 GB | 40 GB | 1 TB / 4 Mbps | ~$10 |

**Pros:** Same as Tencent Cloud — full server control, competitive pricing.
**Cons:** Same as Tencent — manual setup.

## Option 5: HK Lightweight Server (No ICP License Required)

| Provider | Plan | Monthly Cost | Benefit |
|----------|------|-------------|---------|
| Aliyun HK | 2 vCPU / 2 GB | ~$10-15/mo | No ICP needed |
| Tencent Cloud HK | 1 vCPU / 2 GB | ~$8-12/mo | No ICP needed |
| AWS Lightsail (Tokyo) | 1 vCPU / 1 GB | ~$12/mo | Global infrastructure |

**Benefit:** Avoids ICP license requirement (China-only). Better for demo to international clients.

## SQLite → Postgres Migration Path

### Phase 1 (V0.5A) — SQLite Local
```
Prisma Schema → SQLite (dev.db)
- No migration needed
- Perfect for local dev
- Zero ops cost
```

### Phase 2 (V0.6) — Postgres Demo
```
Prisma Schema → Postgres (Neon / Supabase)
- Migration steps:
  1. Update datasource in schema.prisma
  2. Run `prisma migrate dev` to create migration
  3. Update .env with DATABASE_URL (postgres://...)
  4. Run `prisma db push` on target database
  5. Run `prisma db seed` to populate seed data
- Verify:
  - All queries still work
  - Edge cases (JSON fields, enums) are compatible
```

### Phase 3 (V0.7) — Postgres Production
```
Same as Phase 2, plus:
- Connection pooling with PgBouncer (optional)
- Point-in-time recovery
- Automated backups
- Read replicas (if needed)
```

### Compatibility Notes

| Feature | SQLite | Postgres | Migration Risk |
|---------|--------|----------|---------------|
| `@default(cuid())` | Works | Works | None |
| `@default(now())` | Works | Works | None |
| JSON fields (stored as String) | Works | Works | None |
| `Float` for `amountCny` | Works | Works | Check precision |
| `findFirst` with `orderBy` | Works | Works | None |
| `deleteMany` | Works | Works | None |

## Recommended Roadmap

```
V0.5A ── Local development (SQLite, local storage)
  │
  ├── Cost: $0/mo
  ├── Infrastructure: Your laptop
  └── Good for: Development, testing

V0.6 ── Demo server (Tencent/Aliyun Lite)
  │
  ├── Cost: ~$5-10/mo
  ├── Infrastructure: Cloud VM + Docker + Postgres (same VM)
  ├── ICP: Required for mainland China domain
  └── Good for: Seed users, client demos, sandbox Alipay testing

V0.7 ── Production (Scaled)
  │
  ├── Cost: ~$30-100/mo
  ├── Infrastructure: Cloud VM + Managed Postgres + CDN
  ├── ICP: Required for mainland China domain
  └── Good for: Public launch, real Alipay integration
```

## Recommendation for V0.6

**Tencent Cloud Lighthouse Lite (24 CNY/mo) + SQLite (keep)**

- ~$3.50/mo, enough for demo
- Keep SQLite initially to avoid migration complexity
- Docker Compose with Next.js + SQLite + Nginx
- Only migrate to Postgres when V0.7 approaches

If seed users are international (no China ICP), use **Aliyun HK** or **AWS Lightsail Tokyo** instead.

## Cost Breakdown by Scenario

| Scenario | Monthly | Annual | Notes |
|----------|---------|--------|-------|
| V0.5A local dev | $0 | $0 | Your laptop |
| V0.6 demo (mainland) | $3.50 | $42 | Tencent Lite + no Postgres |
| V0.6 demo (HK/international) | $10 | $120 | HK server, no ICP needed |
| V0.7 production (low) | $30 | $360 | Postgres + server + backups |
| V0.7 production (medium) | $60 | $720 | Higher spec + CDN |
| V0.7 production (high) | $100+ | $1200+ | Multi-region + replica |

## Infrastructure as Code (Future)

When the stack stabilizes in V0.7, provision infrastructure with:

```bash
# Docker Compose (simplest for V0.6)
docker compose up -d    # Next.js + Nginx + Postgres

# For V0.7, consider Terraform for reproducible provisioning
terraform apply         # Cloud VM + DNS + CDN + Postgres
```
