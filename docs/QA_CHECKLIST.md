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

## V0.6 — Demo Cloud Deployment Prep

### Docker
- [ ] `docker build -t agenthr-demo:latest` completes without error
- [ ] `docker compose up -d` starts container on port 3100
- [ ] Application accessible at http://localhost:3100
- [ ] Docker image does NOT include prisma/dev.db
- [ ] Docker image does NOT include .env

### Health / Readiness
- [ ] `GET /api/health` returns status, uptime, version
- [ ] Health endpoint does NOT leak secrets, paths, or credentials
- [ ] Application responds within 5s after container start

### Smoke: Cloud (Verified Locally)
- [ ] Homepage renders with correct stats
- [ ] Real agent packages section visible
- [ ] Checkout flow completes (mock, no real payment)
- [ ] Dashboard shows purchase/download history
- [ ] Admin submissions queue renders
- [ ] Admin payments mock panel renders
- [ ] R3/R4 API calls return 403
- [ ] All runtime API endpoints respond correctly

### Deployment Docs
- [ ] `docs/DEMO_DATA_FREEZE_V0_6.md` — scope, reset, storage hygiene documented
- [ ] `docs/SQLITE_TO_POSTGRES_PLAN.md` — migration plan documented
- [ ] `docs/DEMO_CLOUD_DEPLOYMENT_PLAN.md` — deployment steps documented
- [ ] `docs/DEPLOYMENT_SECURITY_CHECKLIST.md` — security checklist documented
- [ ] `docs/DEMO_WALKTHROUGH.md` — demo path documented

### Security Checklist
- [ ] .env NOT in git
- [ ] .env.example uses placeholders only
- [ ] No real keys, tokens, or credentials committed
- [ ] Storage uploads NOT committed
- [ ] No real customer PII in demo data
- [ ] No real payment processing in demo
- [ ] No real LLM calls in demo
- [ ] R3/R4 blocked — calls return 403
- [ ] Health endpoint leaks no secrets
- [ ] Docker image excludes dev.db and .env
- [ ] Pre-launch secret scan completed
- [ ] Dockerfile uses non-root user consideration

### Demo Walkthrough
- [ ] Homepage → /real-agents → agent detail → checkout → dashboard → admin flow works
- [ ] All 13 walkthrough steps produce expected results
- [ ] Real agent package validator smoke test passes

## Build Verification

- [ ] `pnpm lint` — 0 errors, 0 warnings
- [ ] `pnpm typecheck` — 0 errors
- [ ] `pnpm build` — 96 pages, 0 errors
- [ ] `pnpm verify` — all three pass

## V0.7 — Seed User Trial & Demo Polish

### New Documentation
- [ ] `docs/DOMAIN_BRAND_PREP_V0_7.md` — domain strategy documented
- [ ] `docs/SEED_USER_TRIAL_PLAYBOOK_V0_7.md` — trial flow and metrics documented
- [ ] `docs/SEED_USER_FEEDBACK_FORM.md` — structured feedback form documented
- [ ] `docs/SEED_USER_INVITATION_COPY.md` — 3 invitation templates documented

### Real Agent Package Polish
- [ ] `claude-code-workorder-reviewer/README.md` — Trial Use Case + What to Ask sections added
- [ ] `claude-code-workorder-reviewer/risk_card.md` — Professional Advice Boundary section added
- [ ] `construction-claim-reviewer/README.md` — Trial Use Case + What to Ask sections added
- [ ] `construction-claim-reviewer/risk_card.md` — Professional Advice Boundary section added
- [ ] `contract-risk-summarizer/README.md` — Trial Use Case + What to Ask sections added
- [ ] `contract-risk-summarizer/risk_card.md` — Professional Advice Boundary section added

### Nav & Scripts
- [ ] `/demo` link visible in floating nav pill (between Docs and Pricing)
- [ ] `smoke:seed-trial` script entry in package.json
- [ ] `pnpm smoke:seed-trial` runs without error

### Root README
- [ ] README.md lists V0.7 features and /demo route

## V0.7A — Market Matrix & Multi-Track Real Agents

### Strategy Documents
- [ ] docs/AGENT_SELECTION_MATRIX.md exists
- [ ] docs/MULTI_VERTICAL_AGENT_ROADMAP.md exists

### Positioning
- [ ] README.md top description includes "Hire AI agents for real work"
- [ ] README.md lists V0.7A in version history
- [ ] README.md has "Five Product Tracks" section
- [ ] README.md route table includes /real-agents entry
- [ ] Homepage hero subtitle uses new positioning text

### /real-agents Page (5 Tracks, 8 Agents)
- [ ] Page shows "Why Five Tracks?" section
- [ ] Track 1: AI Workflow/Developer
- [ ] Track 2: Document/Contract/Business
- [ ] Track 3: Content/E-commerce
- [ ] Track 4: Sales/Service/Ops
- [ ] Track 5: Industry Vertical
- [ ] Each card shows: name, track label, risk badge, tools, delivery types, trial use case
- [ ] Each card has "Real Package Available" green badge

### Expanded Real Agent Packages
- [ ] All 8 packages have 11 standard files
- [ ] All 8 packages have eval_cases.json with >= 5 cases
- [ ] All 8 risk_card.md files have Professional Advice Boundary
- [ ] All 8 README.md files have Trial Use Case + What to Ask
- [ ] No real secrets or customer data in agent packages

### Smoke Scripts
- [ ] smoke:market script entry in package.json
- [ ] smoke:expanded-real-agents script entry in package.json
- [ ] pnpm smoke:market runs without error
- [ ] pnpm smoke:expanded-real-agents runs without error

### Documentation
- [ ] docs/ROADMAP.md has V0.7A row with [x] items

## V0.7B — Product UX: i18n Language Switch, Navigation Active States, Agent Categories, Admin Console

### Components
- [ ] src/components/site-nav.tsx exists and uses usePathname()
- [ ] src/components/language-toggle.tsx exists with form-based language switch
- [ ] LanguageToggle renders inside SiteNav

### i18n
- [ ] src/lib/i18n.ts exists with 'nav.home' and 'nav.demo' keys
- [ ] i18n.ts has both 'en' and 'zh' language dictionaries
- [ ] src/app/api/lang-switch/route.ts exists for language switching
- [ ] Language switch form posts to /api/lang-switch

### Agent Categories
- [ ] src/lib/agent-categories.ts exists with CATEGORIES array
- [ ] CATEGORIES array includes all 5 tracks plus 'all'
- [ ] AGENT_CATEGORY_MAP covers all 9 real agent packages
- [ ] getAgentCategory() provides fallback

### Admin Console
- [ ] /admin route renders overview page with stats cards
- [ ] Stats cards show: Agents, Real Packages, Submissions, Purchases, API Runs
- [ ] Section navigation blocks link to admin sub-pages
- [ ] Admin Mock Only banner visible at top
- [ ] No create/edit/delete buttons

### Nav Active States
- [ ] site-nav.tsx imports usePathname from next/navigation
- [ ] isActive() function checks pathname dynamically
- [ ] Each nav link has proper active/inactive styling
- [ ] No hardcoded "Demo active" or similar patterns
- [ ] matchPrefix logic for /agents, /developers, /admin routes

### Smoke Script
- [ ] scripts/smoke-product-ux.ts exists with all 11 checks
- [ ] smoke:product-ux script entry in package.json
- [ ] pnpm smoke:product-ux runs without error

### Security & Hygiene
- [ ] .env.example contains DO_NOT_COMMIT placeholders
- [ ] No real API keys in .env.example
- [ ] No .env file in project root
- [ ] .gitignore covers storage/ directories with .gitkeep
- [ ] .gitkeep files exist for all storage subdirectories

### Documentation
- [ ] README.md updated to V0.7B with Product UX description
- [ ] README.md route table includes /admin entry
- [ ] README.md mentions language toggle/i18n
- [ ] docs/ROADMAP.md has V0.7B row with [x] items
- [ ] docs/DEMO_WALKTHROUGH.md includes /admin route
- [ ] docs/COMMERCIALIZATION_ANALYSIS.md has five tracks note
- [ ] docs/SEED_USER_TRIAL_PLAYBOOK_V0_7.md updated with new user groups

## V0.7B.2 — Unified Agent Catalog: Real Agents in /agents marketplace

### Agent Catalog
- [ ] src/lib/agent-catalog.ts exists with CatalogAgent interface
- [ ] getAllCatalogAgents() returns >= 8 agents
- [ ] All 8 expected agent slugs present in catalog
- [ ] Catalog includes ready/demo/coming-soon statuses
- [ ] All 'ready' catalog agents have non-empty packagePath
- [ ] commit-review-agent is 'coming-soon' (no packagePath needed)

### Marketplace Unification
- [ ] /agents page exists and renders catalog
- [ ] /real-agents page still exists as compat page
- [ ] /demo page exists
- [ ] /agents route table description mentions Real Agents are merged

### Smoke Script
- [ ] scripts/smoke-agent-catalog.ts exists with 12 checks
- [ ] smoke:agent-catalog script entry in package.json
- [ ] pnpm smoke:agent-catalog runs without error

### Nav Updates
- [ ] site-nav.tsx ITEMS array does NOT contain /real-agents
- [ ] site-nav.tsx ITEMS array still contains /agents

### Security & Hygiene
- [ ] No .env file in project root
- [ ] No .secrets directory
- [ ] No credentials files
- [ ] .env.example has DO_NOT_COMMIT placeholder

### Documentation
- [ ] README.md updated to V0.7B.2 with Unified Agent Catalog description
- [ ] README.md route table removes standalone /real-agents row
- [ ] README.md version history includes V0.7B.2
- [ ] docs/ROADMAP.md has V0.7B.2 row with [x] items
- [ ] docs/QA_CHECKLIST.md has V0.7B.2 section
- [ ] docs/DEMO_WALKTHROUGH.md uses /agents?status=ready instead of /real-agents
- [ ] docs/AGENT_SELECTION_MATRIX.md notes unified marketplace
- [ ] docs/MULTI_VERTICAL_AGENT_ROADMAP.md references updated
