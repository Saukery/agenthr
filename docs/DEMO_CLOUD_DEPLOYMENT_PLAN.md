# Demo Cloud Deployment Plan — V0.6

## Status: Planning Only

**V0.6 is NOT going to cloud.** This document outlines the plan for future deployment.

## Cost-Priority Route

```
Local Dev → Low-Cost Lite Server Demo → Production (OSS/Postgres)
```

1. **Local development** (V0.6) — pnpm dev on local machine.
2. **Low-cost domestic lite server** — Tencent Cloud ~$3-5/mo or Aliyun ~$4-6/mo.
3. **Later** — Consider OSS object storage + Postgres managed service for scale.

## Estimated Server Costs (Rough, No Price Commitment)

| Provider | Spec | Est. Monthly |
|----------|------|-------------|
| Tencent Cloud (Lite) | 1C2G, 40GB SSD | ~$3-5 USD |
| Aliyun (Lite) | 1C2G, 40GB SSD | ~$4-6 USD |

> These are rough estimates. Actual pricing depends on region, bandwidth, and promotional offers. No vendor price commitment is made.

## Docker Build

```bash
# Build the Next.js standalone image
docker build -t agenthr-demo:latest .

# Or use docker compose
docker compose build
```

## Docker Compose

```yaml
# docker-compose.yml (example)
version: '3.8'
services:
  app:
    image: agenthr-demo:latest
    ports:
      - "3100:3100"
    env_file:
      - .env
    volumes:
      - ./data:/app/data
      - ./public/uploads:/app/public/uploads
    restart: unless-stopped
```

## Environment Variables

```
NEXT_PUBLIC_APP_URL=http://your-domain:3100
DATABASE_URL=file:./data/dev.db
```

## Port

- **3100** — fixed port for AgentHR (quant-mini uses 3000).

## Operations

```bash
# Start
docker compose up -d

# View logs
docker compose logs -f

# Restart
docker compose restart

# Backup SQLite database
cp data/dev.db data/dev.db.backup.$(date +%Y%m%d_%H%M%S)
```

## Recommendation

- **V0.6** — Demo server for internal/staging review.
- **V0.7** — Production hardening: Postgres migration, object storage, monitoring.
