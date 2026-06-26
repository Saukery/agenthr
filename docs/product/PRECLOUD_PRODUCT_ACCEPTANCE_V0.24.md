# Pre-Cloud Product Acceptance — V0.24

## Current State
- Branch: `main`
- HEAD: 252afdc
- Status: Pre-cloud candidate, local demo complete

## Completed Capabilities

| Capability | Version | Notes |
|-----------|---------|-------|
| Browse/search/detail marketplace | V0.1-V0.10 | Complete |
| Real agent packages (8 agents) | V0.5C | Complete |
| Upload/validation/review/approve | V0.9-V0.19 | Complete |
| Local upload storage candidate | V0.19 | Gitignored |
| Purchase/entitlement/download grant | V0.18 | Local mock |
| Local auth candidate (crypto pbkdf2) | V0.20 | Pre-cloud |
| Admin guard | V0.20 | AGENTHR_DEMO_ADMIN_ENABLED |
| API key enforcement | V0.21 | Hash-based, sha256 |
| Run persistence | V0.21 | AgentRun + UsageLog |
| Usage records | V0.21 | DB-backed |
| Reviews/trust layer | V0.22 | DB-backed |
| i18n zh/en | V0.7B-V0.10 | Complete |
| Demo-only banner | V0.12 | Site-wide |

## Local Start
```bash
pnpm exec next dev -H 127.0.0.1 -p 3100
# → http://127.0.0.1:3100
```

## Browser Acceptance Path
1. `/` — homepage with search
2. `/agents` — marketplace with categories/scores
3. `/agents/senior-code-reviewer` — detail + mock run
4. `/submit/upload` — validation flow
5. `/admin` — admin guard then console
6. `/admin/submissions` — review queue
7. `/checkout/senior-code-reviewer` — mock purchase
8. `/account` — user dashboard
9. `/developers/api-keys` — API key management
10. `/developers/usage` — usage stats
11. `/account/reviews` — reviews management

## Real Capabilities NOT Integrated
- Real payment provider
- Real LLM API calls
- Real cloud object storage (S3/OSS)
- Production auth hardening
- Email/SMS
- Monitoring/alerting
- Legal/privacy finalization
- Production admin protection

## Pre-Cloud Actions
1. Sync main into staging/vercel-neon-demo
2. Refresh Postgres schema switch if needed
3. Create GitHub remote
4. Create Neon project
5. Create Vercel project
6. Configure env vars
7. Protect admin routes
8. Preview deploy
9. Bind getagenthr.com only after staging pass

## Go / No-Go
- Go: all smokes pass, browser path verified, admin protected, demo banner visible
- No-Go: admin exposed, upload 500s, DB migration fails, secrets leaked
