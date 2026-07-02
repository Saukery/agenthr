# C6 — Neon Postgres Security Debt Plan

> 2026-07-02 · AgentHR staging/vercel-neon-demo
>
> **Status:** PLAN ONLY — no credential rotation, no env changes, no infra changes.
> This document catalogs known security debt for prioritization before production.

---

## Context

AgentHR on `staging/vercel-neon-demo` uses a Neon Postgres database accessed via
Prisma ORM. Two environment variables carry the connection:

| Variable | Purpose | Stored in |
|----------|---------|-----------|
| `DATABASE_URL` | Pooled connection (PgBouncer) | Vercel env vars |
| `DIRECT_URL` | Direct connection (migrations) | Vercel env vars |

The current setup is **demo-only** (no real payments, no real auth, mock modes).
Security debt items below are categorized by when they become critical.

---

## Debt Register

### D1: Long-lived, never-rotated database credentials

| Field | Detail |
|-------|--------|
| **Severity** | MEDIUM (demo) → HIGH (production) |
| **Current state** | DATABASE_URL and DIRECT_URL have never been rotated since initial Neon project creation. Age unknown. |
| **Risk** | Credential leak (via Vercel dashboard, CI logs, local .env theft) gives persistent access. No time-bound tokens. |
| **When critical** | Before any real user data or payment processing |
| **Remediation** | 1. Generate new Neon credentials via Neon Console 2. Update Vercel env vars 3. Verify app starts with new creds 4. Revoke old credentials in Neon Console |
| **Blockers** | None — rotation is straightforward but requires coordinated Vercel+Neon access |
| **Estimated effort** | 15 min |

### D2: No IP allowlist on Neon connection

| Field | Detail |
|-------|--------|
| **Severity** | LOW (demo) → MEDIUM (production) |
| **Current state** | Neon accepts connections from any IP. No network-layer restriction. |
| **Risk** | Stolen credentials can be used from any location. No geographic or IP-based defense-in-depth. |
| **When critical** | Before production |
| **Remediation** | 1. Identify Vercel's outbound IP ranges (Vercel publishes these) 2. Add Vercel IP ranges to Neon IP allowlist 3. Add developer office/VPN IPs for direct access 4. Test connectivity from allowed and blocked IPs |
| **Blockers** | Need Vercel deployment's actual outbound IPs (varies by plan) |
| **Estimated effort** | 30 min |

### D3: No read-only database user for analytics/seed verification

| Field | Detail |
|-------|--------|
| **Severity** | LOW (demo) → MEDIUM (production) |
| **Current state** | All code paths (app, seed scripts, smoke tests) use the same `DATABASE_URL` with full read-write access. No least-privilege user exists. |
| **Risk** | A bug in a seed script or smoke test could accidentally mutate production data. No blast-radius reduction. |
| **When critical** | When seed scripts or smoke tests run against staging with real-ish data |
| **Remediation** | 1. Create a Neon read-only role 2. Add `DATABASE_URL_READONLY` env var 3. Update smoke/seed scripts to optionally use read-only connection 4. Document which operations need write vs read |
| **Blockers** | None technical; just prioritization |
| **Estimated effort** | 20 min |

### D4: DATABASE_URL logged in Vercel build output risk

| Field | Detail |
|-------|--------|
| **Severity** | MEDIUM |
| **Current state** | Prisma uses `DATABASE_URL` via `env("DATABASE_URL")` in `schema.prisma`. If a build step or migration command echoes it, it appears in Vercel build logs (which are less protected than env vars). |
| **Risk** | Accidental credential exposure in build logs. Vercel build logs persist and may be accessible to team members who shouldn't see credentials. |
| **When critical** | Already relevant — should be verified |
| **Remediation** | 1. Audit Vercel build logs for any DATABASE_URL output 2. Set `--no-color` and `--log-level=error` on prisma CLI commands in build 3. Consider using Vercel's "Sensitive" env var flag (masks value in logs) |
| **Blockers** | Requires Vercel dashboard access to review build logs |
| **Estimated effort** | 10 min (audit) + 5 min (fix if needed) |

### D5: No automated backup verification

| Field | Detail |
|-------|--------|
| **Severity** | LOW (demo) → CRITICAL (production) |
| **Current state** | Neon provides automatic backups (point-in-time recovery). No automated verification that backups are restorable. No scheduled test-restore. |
| **Risk** | Backup corruption or configuration error goes undetected. Discovered only at disaster-recovery time. |
| **When critical** | When database contains irreplaceable data (user accounts, purchases, agent packages) |
| **Remediation** | 1. Document Neon's backup SLA and RPO/RTO 2. Schedule monthly test-restore to a branch 3. Run smoke suite against restored branch 4. Alert on test-restore failure |
| **Blockers** | Requires Neon branch creation permission; smoke suite must work against a branch |
| **Estimated effort** | 30 min setup + monthly 10 min verification |

### D6: No secret-scanning in CI/CD

| Field | Detail |
|-------|--------|
| **Severity** | LOW (demo) → MEDIUM (production) |
| **Current state** | `DEPLOYMENT_SECURITY_CHECKLIST.md` recommends a pre-launch `gitleaks` or `trufflehog` scan, but it is manual and not enforced. CI runs `npm run build` only. |
| **Risk** | Accidental commit of a real DATABASE_URL (e.g., copying .env to .env.example by mistake) would not be caught until manual review. `.env.example` contains placeholder values but a copy-paste error could write real values. |
| **When critical** | Before any team members besides Boss have repo access |
| **Remediation** | 1. Add `gitleaks detect` or `trufflehog filesystem .` to CI 2. Configure baseline for known false positives 3. Set scan to run on every PR 4. Block merge on detected secrets |
| **Blockers** | Choosing a scanning tool; CI runner access |
| **Estimated effort** | 20 min |

### D7: No credential exposure incident response plan

| Field | Detail |
|-------|--------|
| **Severity** | MEDIUM (all environments) |
| **Current state** | If DATABASE_URL is leaked, there is no documented procedure for: who to notify, how to rotate, how to verify no unauthorized access occurred, how to audit Neon query logs. |
| **Risk** | Slow, ad-hoc response to credential leak. Potential for incomplete rotation (old creds still valid). |
| **When critical** | Already relevant |
| **Remediation** | 1. Write 5-step IR plan: detect → contain → rotate → audit → verify 2. Identify who has Neon Console access 3. Document Neon audit log query procedure 4. Pre-write the credential rotation commands |
| **Blockers** | None |
| **Estimated effort** | 15 min |

---

## Prioritized Roadmap

| Order | Item | Why first |
|-------|------|-----------|
| **P0** | D4: Build log audit | Quick win, high impact if creds are already exposed |
| **P1** | D1: Credential rotation | Most impactful single action — invalidates any unknown leaks |
| **P2** | D7: IR plan | Needed before any real incident; enables fast rotation |
| **P3** | D2: IP allowlist | Defense-in-depth; meaningful once prod IPs are known |
| **P4** | D6: Secret scanning | Prevents future leaks; gate before team expansion |
| **P5** | D3: Read-only user | Least-privilege; needed before analytics/seed maturity |
| **P6** | D5: Backup verification | Important but Neon's managed backups reduce urgency |

---

## What This Plan Does NOT Authorize

- ❌ Rotating Neon credentials now
- ❌ Changing DATABASE_URL or DIRECT_URL
- ❌ Modifying Vercel environment variables
- ❌ Creating Neon branches or roles
- ❌ Running gitleaks/trufflehog against the repo
- ❌ Modifying CI/CD pipeline configuration

These actions require a separate, explicit C7 execution authorization.

---

## Verification (read-only)

```bash
# Confirm DATABASE_URL is NOT in any committed file
cd /Users/a1/projects/agenthr
grep -r "DATABASE_URL" --include="*.ts" --include="*.tsx" --include="*.json" --include="*.md" . \
  | grep -v node_modules | grep -v .next | grep -v .env.example | grep -v docs/

# Expected result: only prisma/schema.prisma references DATABASE_URL via env("DATABASE_URL")
# and scripts that validate its presence without printing the value.

# Confirm .env is gitignored
git check-ignore .env && echo ".env is gitignored: PASS" || echo "WARNING: .env not gitignored"
```
