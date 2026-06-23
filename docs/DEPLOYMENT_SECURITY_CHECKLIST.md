# Deployment Security Checklist

> Pre-flight checks before any demo or production deployment.

## Environment & Secrets

- [ ] `.env` is NOT committed to git (in `.gitignore`).
- [ ] `.env.example` uses placeholder values only — no real keys, tokens, or passwords.
- [ ] No API keys, JWTs, or credentials in any committed file.

## Storage & Data

- [ ] `public/uploads/` contents NOT committed (in `.gitignore`).
- [ ] `prisma/dev.db` NOT committed (in `.gitignore`).
- [ ] No real customer PII in demo data.
- [ ] No real payment information stored anywhere.

## Payment & LLM

- [ ] No real payment processing in demo mode.
- [ ] No real LLM API calls in demo mode (all responses mocked).
- [ ] Alipay/WeChat sandbox keys are the only payment credentials — and they stay in `.env` only.

## R3/R4 Controls

- [ ] R3 agents: API calls return 403 "Coming Soon".
- [ ] R4 agents: API calls return 403 "Disabled".
- [ ] No R3/R4 agent can be executed or invoked via any route.

## Health Endpoint

- [ ] `GET /api/health` does NOT leak:
  - Environment variables
  - Database credentials
  - File system paths
  - API keys or tokens
- [ ] Health response is limited to: status, uptime, version.

## Docker Image

- [ ] Docker image does NOT include `prisma/dev.db` (SQLite file is mounted as a volume).
- [ ] Docker image does NOT include `.env` files.
- [ ] Docker image uses a `.dockerignore` to exclude secrets and local data.

## Backup & Logs

- [ ] SQLite database is backed up before any restart or update.
- [ ] Logs are rotated or truncated — no indefinite log accumulation.
- [ ] Backup files are stored outside the application directory.

## Permissions

- [ ] Application runs as non-root user in Docker (consider `USER node` or similar).
- [ ] Filesystem uploads directory has restricted permissions (not world-writable).

## Pre-Launch

- [ ] Run a secret scan before any deployment:
  ```bash
  grep -r --include="*.{js,ts,tsx,json,yaml,yml,toml,env}" -E \
    '(sk-[A-Za-z0-9]+|api[-_]?key|secret|password|token|credential)' \
    --exclude-dir=node_modules --exclude-dir=.next .
  ```
- [ ] Verify no `.env` file is accidentally staged: `git status --short | grep .env`
- [ ] Confirm `pnpm build` completes with 0 errors.
- [ ] Confirm `pnpm lint` completes with 0 errors.
