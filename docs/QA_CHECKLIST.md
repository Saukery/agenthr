# QA Checklist — AgentHR V0.1

## Homepage (/)

- [ ] Hero section renders with title and subtitle
- [ ] Stats cards show correct numbers (58/10/10/8)
- [ ] Explore bento grid has 4 cards
- [ ] All links navigate correctly
- [ ] MVP notice banner visible

## Agent List (/agents)

- [ ] Agent cards render in responsive grid (1/2/3 columns)
- [ ] Each card shows: name, tagline, role badge, industry badge, risk badge, tools, price
- [ ] Filter by role/industry/tool/risk via URL query params
- [ ] Active filter pills shown with remove (x) button
- [ ] Empty state shown when no matches
- [ ] R3 agents show "Coming Soon" amber badge
- [ ] R4 agents show "Disabled" red badge
- [ ] Result count shown ("共 N 个 Agent")

## Agent Detail (/agents/[slug])

- [ ] Title, tagline, description rendered
- [ ] Role, industry, risk level badges shown
- [ ] Highlights list rendered
- [ ] Use cases section rendered
- [ ] Tools list rendered
- [ ] Price, status, dates in metadata grid
- [ ] R3/R4 agents show prominent red banner with risk explanation
- [ ] Back link navigates to /agents

## Industry Pages (/industries/[industry])

- [ ] Header shows industry name, icon, description
- [ ] Agent count shown
- [ ] Finance/insurance page shows compliance banner
- [ ] Healthcare/pharma page shows compliance banner
- [ ] Legal/compliance page shows compliance banner
- [ ] Non-regulated industries do NOT show compliance banner
- [ ] Agent cards same format as list page

## Role Pages (/roles/[role])

- [ ] Header shows role name, icon, description
- [ ] Agent count shown
- [ ] Agent cards render correctly

## Tool Pages (/tools/[tool])

- [ ] Header shows tool name, icon, description
- [ ] Agent count shown ("共 N 个 Agent 使用该工具")
- [ ] Agent cards render correctly

## Risk Levels (/risk-levels)

- [ ] All 5 risk levels shown as cards
- [ ] Each card: code badge (colored), name, nameZh, description
- [ ] R0-R2 show "MVP Ready" green badge
- [ ] R3-R4 show "Coming Soon" amber badge with reduced opacity

## Admin (/admin/agents)

- [ ] Read-only banner visible at top
- [ ] Table with all agents shown
- [ ] Columns: name, role, industry, risk level, status, tools count, created date
- [ ] Search bar filters by name/role/industry/risk
- [ ] No create/edit/delete buttons anywhere
- [ ] Footer disclaimer present

## Docs (/docs/[slug])

- [ ] /docs/package-spec renders
- [ ] /docs/risk-levels renders
- [ ] /docs/mvp-boundary renders
- [ ] 404 for unknown slugs

## R3/R4 Restrictions

- [ ] Contract Analyzer (R3): detail page shows Coming Soon banner
- [ ] Legal Document Reviewer (R3): detail page shows Coming Soon banner
- [ ] Drug Interaction Checker (R4): detail page shows Disabled banner
- [ ] Patient Triage Assistant (R4): detail page shows Disabled banner
- [ ] Tax Preparation Assistant (R4): detail page shows Disabled banner
- [ ] Labor Law Checker (R4): detail page shows Disabled banner
- [ ] Investment Researcher (R4): detail page shows Disabled banner

## Responsive / Mobile

- [ ] Homepage layout works on mobile (< 768px)
- [ ] Agent grid collapses to single column
- [ ] Floating nav pill visible and functional
- [ ] Admin table scrollable horizontally

## Forbidden Files Audit

- [ ] No `.env` files in project
- [ ] No `.secrets` directory
- [ ] No `*.pem` or `*.key` files
- [ ] No `credentials` or `tokens` files
- [ ] `node_modules/` in .gitignore
- [ ] `.next/` in .gitignore
- [ ] `*.db` in .gitignore

## V0.4 — Developer Platform

### /developers
- [ ] Hero section renders with title, subtitle, and CTA buttons
- [ ] Stats cards show correct counts (developers, runs, agents available)
- [ ] 3 integration option cards render (REST API / AgentHR Skill / MCP Connector)
- [ ] Quick links section renders with 4 links
- [ ] Mock Runtime Notice banner visible at bottom

### /developers/api-keys
- [ ] API key list renders
- [ ] Create/revoke key functionality works
- [ ] Key preview shows masked key string

### /developers/usage
- [ ] Usage stats render correctly
- [ ] Chart or table shows per-endpoint breakdown

### /developers/docs
- [ ] API documentation renders
- [ ] All 5 endpoints documented (search_agents, get_agent, call_agent, get_run_status, get_usage)
- [ ] SDK examples visible (cURL, TypeScript, Python)
- [ ] MCP integration guide visible

### Homepage Runtime Section
- [ ] "Agent-to-Agent Runtime" section renders between Explore grid and MVP Notice
- [ ] 3 cards: REST API / AgentHR Skill / MCP Connector
- [ ] All cards link to /developers/docs

### Agent Detail API Status
- [ ] R0-R2 agents show green "API Callable" badge with docs link
- [ ] R3-R4 agents show red "API Blocked" badge with "Not callable in V0.4" text

### API Mock Endpoints
- [ ] `GET /api/agents` returns agent list with filters
- [ ] `GET /api/agents/:slug` returns full agent detail
- [ ] `POST /api/agents/:slug/call` (R0-R2) returns mock run result
- [ ] `POST /api/agents/:slug/call` (R3-R4) returns 403 blocked
- [ ] `GET /api/runs/:runId` returns run status
- [ ] `GET /api/usage` returns account usage stats

### Integration Files
- [ ] `integrations/agenthr-skill/SKILL.md` — Skill definition complete
- [ ] `integrations/agenthr-skill/examples/` — Call and search workflows
- [ ] `integrations/mcp-server-mock/tools.json` — 5 tool definitions
- [ ] `integrations/sdk-examples/` — curl, TypeScript, Python examples
- [ ] `docs/RUNTIME_API_V0_4.md` — Full API documentation
- [ ] `docs/MCP_CONNECTOR_PLAN.md` — MCP connector design plan

### R3/R4 API Blocking
- [ ] Contract Analyzer (R3): call returns 403
- [ ] Legal Document Reviewer (R3): call returns 403
- [ ] Drug Interaction Checker (R4): call returns 403
- [ ] Patient Triage Assistant (R4): call returns 403
- [ ] Tax Preparation Assistant (R4): call returns 403
- [ ] Labor Law Checker (R4): call returns 403
- [ ] Investment Researcher (R4): call returns 403

## Build Verification

- [ ] `pnpm lint` — 0 errors, 0 warnings
- [ ] `pnpm typecheck` — 0 errors
- [ ] `pnpm build` — 96 pages, 0 errors
- [ ] `pnpm verify` — all three pass
