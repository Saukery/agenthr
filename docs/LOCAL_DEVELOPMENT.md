# Local Development Guide

## Prerequisites
- Node.js 18+
- pnpm 9+

## Quick Start

```bash
cd ~/projects/agenthr

# 1. Install dependencies
pnpm install

# 2. Initialize database + seed
pnpm db:push
pnpm db:seed

# 3. Start dev server
pnpm dev
# → http://127.0.0.1:3100
```

## Scripts

| Command | Purpose |
|---------|---------|
| `pnpm dev` | Start dev server on 127.0.0.1:3100 |
| `pnpm build` | Production build |
| `pnpm lint` | ESLint check |
| `pnpm typecheck` | TypeScript type check |
| `pnpm verify` | Run lint + typecheck + build |
| `pnpm db:push` | Push Prisma schema to SQLite |
| `pnpm db:seed` | Seed 58 mock agents |
| `pnpm db:studio` | Open Prisma Studio |
| `pnpm db:generate` | Generate Prisma client |

## Port Convention

| Project | Port | Binding |
|---------|------|---------|
| quant-mini | 3000 | production |
| **AgentHR** | **3100** | `127.0.0.1` only |

AgentHR MUST NOT use port 3000. The dev script is hard-coded to `-p 3100`.

## Files NOT to Commit

```
node_modules/
.next/
prisma/dev.db
prisma/dev.db-journal
.env
.env.*
```

All of the above are covered by `.gitignore`.

## Manual Verification Checklist

After `pnpm dev`, verify these pages load:

- [ ] http://127.0.0.1:3100/ — Homepage
- [ ] http://127.0.0.1:3100/agents — Agent list with filters
- [ ] http://127.0.0.1:3100/agents/senior-code-reviewer — Agent detail
- [ ] http://127.0.0.1:3100/roles/coding — Role page
- [ ] http://127.0.0.1:3100/industries/finance-insurance — Industry + compliance banner
- [ ] http://127.0.0.1:3100/industries/healthcare-pharma — Healthcare compliance banner
- [ ] http://127.0.0.1:3100/industries/legal-compliance — Legal compliance banner
- [ ] http://127.0.0.1:3100/tools/claude-code — Tool page
- [ ] http://127.0.0.1:3100/risk-levels — Risk levels
- [ ] http://127.0.0.1:3100/docs/package-spec — Package spec
- [ ] http://127.0.0.1:3100/admin/agents — Admin (read-only)

## Troubleshooting

**Q: quant-mini 3000 is occupied by AgentHR?**
A: AgentHR dev server is fixed to 3100. It should never occupy 3000. If you see AgentHR on 3000, kill the process and use `pnpm dev` (which binds 3100).

**Q: bg-surface-950 class not found?**
A: Run `pnpm dev` (not `next dev` directly). The Tailwind config is properly set up with the full `surface` color palette.

**Q: Prisma client not found?**
A: Run `pnpm db:generate` or `pnpm install` (postinstall auto-runs it).
