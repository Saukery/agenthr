# Pre-Cloud Product Freeze — V0.23

## Completed Product Capabilities

| Capability | Status |
|-----------|:------:|
| Browse/search agents | ✅ |
| Agent detail (scores/reviews/delivery/API) | ✅ |
| Real agent packages (8 agents) | ✅ |
| i18n (zh/en) | ✅ |
| Submit Agent Package (sample + local) | ✅ |
| Static validation (12 rules) | ✅ |
| Admin review (approve/reject) | ✅ |
| Marketplace listing (approved agents) | ✅ |
| Account shell (demo user) | ✅ |
| Developer API keys (mock) | ✅ |
| Runtime runs (mock) | ✅ |
| Purchase/entitlement/download | ✅ |
| Upload storage (local, gitignored) | ✅ |
| Local auth (crypto-pbkdf2) | ✅ |
| Admin guard (middleware) | ✅ |
| Reviews/ratings | ✅ |
| Demo-only banner | ✅ |

## Local Usage

```bash
pnpm dev    # → http://127.0.0.1:3100
pnpm build  # verify build
pnpm verify # all quality gates
```

## Pre-Cloud Blocking Items

| Item | Blocker? |
|------|:------:|
| Production auth hardening | ✅ Blocker |
| Real payment integration | ✅ Blocker |
| Object storage (S3/OSS) | ✅ Blocker |
| Production admin protection | ✅ Blocker |
| Legal/privacy notice | ✅ Blocker |
| Monitoring/alerting | ✅ Blocker |
| DNS configuration | ✅ Blocker |

## Post-Cloud First Actions

1. Configure Vercel + Neon staging (see staging runbook)
2. Enable admin protection (Vercel Password Protection)
3. Add legal/privacy pages
4. Create production seed data (no real user data)
5. Enable full smoke suite on staging
6. Browser acceptance test (zh + en)

## Safety Rules

- Do NOT upload real customer data
- Do NOT upload .env or secrets
- Do NOT run Agent Package scripts
- Admin routes MUST be protected before public DNS
- dev.db MUST NEVER be committed

## Acceptance Checklist

- [ ] All smokes pass
- [ ] Build passes
- [ ] zh mode functional
- [ ] en mode functional
- [ ] Upload → validate → submit → admin approve → marketplace
- [ ] Purchase → entitlement → download grant
- [ ] Demo-only banner visible on all pages
- [ ] No .env or dev.db staged
