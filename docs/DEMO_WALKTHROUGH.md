# Demo Walkthrough — V0.6

> Follow in order for the complete demo experience.

## 1. Homepage (/)

- Hero section with title and project tagline.
- Stats cards: 58 agents, 10 roles, 10 industries, 8 tools.
- Real Agent Packages section highlighting 3 real packages.
- Agent-to-Agent Runtime section with REST API / AgentHR Skill / MCP Connector cards.

## 2. /agents?status=ready (Unified Agent Marketplace)

- Shows all real agent packages filtered by ready status:
  - Claude Code Workorder Reviewer
  - Contract Risk Summarizer
  - Meeting Notes Action Agent
  - Quote Comparison Agent
  - Xiaohongshu Content Planner
  - Sales Follow-up Agent
  - Customer Ticket Router
  - Construction Claim Reviewer
- Each card shows "Real Package Available" badge.
- Previously at /real-agents (compat page retained for legacy links).
- Click through to agent detail.

## 3. Agent Detail (/agents/[slug])

- "Real Package Available" badge visible on real-agent packages.
- Package contents listed (files, scripts, documentation).
- Pricing and metadata visible.
- R3/R4 agents show restricted badges (Coming Soon / Disabled).

## 4. /submit/upload

- Local upload simulation page.
- Select agent type and upload a mock package file.
- Upload triggers a pending submission in the admin queue.
- No real file processing — all simulated.

## 5. /agents (Directory)

- Full agent directory with 58 mock agents.
- Filter by role, industry, tool, risk level.
- Search bar for text search.
- R3/R4 agents show appropriate restrictions.

## 6. /checkout/senior-code-reviewer (Example)

- Mock purchase flow for a real agent package.
- No real payment — sandbox/demo mode.
- Confirmation page with download instructions.
- Purchase recorded in user's dashboard.

## 7. /dashboard/downloads

- Lists authorized downloads for purchased packages.
- Download button triggers file delivery (mock).
- Shows purchase history and download count.

## 8. /developers

- Developer Platform overview.
- API documentation.
- SDK examples (cURL, TypeScript, Python).
- API Key management (mock).
- Usage statistics (mock).

## 9. Runtime API Docs

- **search_agents** — `GET /api/agents?role=developer&industry=tech`
- **get_agent** — `GET /api/agents/[slug]`
- **call_agent** — `POST /api/agents/[slug]/call`
- **get_run_status** — `GET /api/runs/[runId]`
- **get_usage** — `GET /api/usage`

cURL examples:

```bash
# Search agents
curl http://localhost:3100/api/agents

# Get agent detail
curl http://localhost:3100/api/agents/senior-code-reviewer

# Call an agent (R0-R2)
curl -X POST http://localhost:3100/api/agents/senior-code-reviewer/call \
  -H "Content-Type: application/json" \
  -d '{"input": "Review this code"}'

# R3/R4 call returns 403
curl -X POST http://localhost:3100/api/agents/contract-analyzer/call \
  -H "Content-Type: application/json" \
  -d '{"input": "Analyze this contract"}'

# Check run status
curl http://localhost:3100/api/runs/mock-run-001
```

## 9.5. /admin (Admin Console Overview)

- Admin overview page with 5 stats cards (Agents, Real Packages, Submissions, Purchases, API Runs).
- Section navigation blocks for Agent Management, Payment & Orders, Delivery, Developer Platform, System.
- Mock-only banner with amber warning at top.
- All links navigate to admin sub-pages.

## 10. /admin/submissions

- Review queue with pending submissions.
- Accept/Reject actions (mock).
- Submission detail panel with metadata.

## 11. /admin/payments

- Payment mock panel.
- Transaction list with status, amount, dates.
- Payment state machine visible (created → confirmed → completed / failed / refunded).

## 12. /api/health

- Health check endpoint.
- Returns status, version, uptime.
- No secrets exposed.

## 13. Real Agent Package Validator Smoke Test

```bash
# Validate all real agent packages
pnpm validate-packages

# Expected output:
#   ✓ senior-code-reviewer: valid
#   ✓ contract-analyst: valid
#   ✓ marketing-strategist: valid
#   All packages valid (3/3)
```
