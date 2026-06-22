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

## Build Verification

- [ ] `pnpm lint` — 0 errors, 0 warnings
- [ ] `pnpm typecheck` — 0 errors
- [ ] `pnpm build` — 96 pages, 0 errors
- [ ] `pnpm verify` — all three pass
