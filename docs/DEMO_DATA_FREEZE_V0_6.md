# Demo Data Freeze — V0.6

> V0.6 demo data scope and hygiene rules.

## Scope

| Category | Count | Notes |
|----------|-------|-------|
| Mock Agents | 58 | R0-R2, all risk levels covered |
| Real Agent Packages | 3 | Senior Code Reviewer / Contract Analyst / Marketing Strategist |
| Mock Users | 5 | Including 1 admin |
| Mock Purchases | 12 | Across different users and agents |
| Mock Payments | 12 | Corresponding to purchases |
| Mock Downloads | 6 | Some purchases have authorized downloads |
| Runtime API mock | 5 endpoints | search_agents, get_agent, call_agent, get_run_status, get_usage |

## No Real Customer Data

- All names, emails, usage stats are fictional.
- No PII from any production system is included.
- No real billing or payment information is stored.

## Demo Reset

```bash
# 1. Delete SQLite database
rm -f prisma/dev.db

# 2. Push schema
pnpm db:push

# 3. Seed demo data
pnpm db:seed
```

This resets all demo data to a known state identical to the initial seed.

## Storage Hygiene

The following `.gitignore` rules must be in effect:

```
# Database
prisma/dev.db
prisma/dev.db-journal

# Uploaded files (demo)
public/uploads/*
!public/uploads/.gitkeep

# Runtime logs
*.log
```

## Demo Presentation Path

```
Homepage (/) → /real-agents → Agent Detail → /checkout → /dashboard → /admin
```

1. **Homepage** — Hero + stats + Real Agent Packages section
2. **/real-agents** — 3 real agent packages with "Real Package Available" badge
3. **Agent Detail** — Package contents, Real Package badge, pricing
4. **/checkout/[slug]** — Mock purchase flow (no real payment)
5. **/dashboard** — Downloads, purchases history
6. **/admin** — Submissions queue, payments mock panel, data overview
