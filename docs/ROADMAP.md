# AgentHR Roadmap

## V0.1 — Directory MVP (当前版本)
- [x] Agent 目录浏览和筛选
- [x] Agent 详情页
- [x] 分类浏览（岗位/行业/工具）
- [x] 风险等级体系
- [x] 文档页面（封装规范/风险等级/MVP边界）
- [x] Admin Mock 只读页
- [x] 50+ Mock Agent 种子数据
- [x] Prisma + SQLite 数据层

## V0.4 — Developer Platform (当前)
- [x] Runtime API mock (5 endpoints)
- [x] Developer Platform pages (/developers, /developers/docs, /developers/api-keys, /developers/usage)
- [x] Agent-to-Agent Runtime section on homepage
- [x] AgentHR Skill definition
- [x] MCP Server mock tools
- [x] SDK examples (cURL, TypeScript, Python)
- [x] R3/R4 API blocking
- [x] Agent detail API status badges
- [x] Integration documentation (RUNTIME_API_V0_4.md, MCP_CONNECTOR_PLAN.md)

## V0.7B.2 — Unified Agent Catalog: Real Agents in /agents marketplace, catalog smoke
- [x] Real Agents merged into /agents unified marketplace
- [x] /real-agents retained as compat page (redirects or renders legacy layout)
- [x] Agent catalog single source of truth (agent-catalog.ts)
- [x] getAllCatalogAgents() returns all agents including real packages
- [x] All 8 ready agents have packagePath defined
- [x] Catalog supports ready/demo/coming-soon statuses
- [x] smoke:agent-catalog smoke script with 12 checks
- [x] smoke:agent-catalog entry in package.json
- [x] README route table updated: /real-agents row removed, /agents description updated
- [x] README version history updated with V0.7B.2
- [x] docs/ROADMAP.md updated with V0.7B.2 row
- [x] docs/QA_CHECKLIST.md updated with V0.7B.2 checks
- [x] docs/DEMO_WALKTHROUGH.md updated to use /agents?status=ready
- [x] docs/AGENT_SELECTION_MATRIX.md notes agents unified in /agents marketplace
- [x] docs/MULTI_VERTICAL_AGENT_ROADMAP.md references updated

## V0.7B — Product UX: i18n Language Switch, Navigation Active States, Agent Categories, Admin Console
- [x] i18n language switch (中英文切换) via /api/lang-switch route
- [x] LanguageToggle component in site nav
- [x] site-nav.tsx uses usePathname() for dynamic active state
- [x] No hardcoded "Demo active" pattern in nav
- [x] i18n.ts with nav.home and nav.demo keys
- [x] agent-categories.ts with CATEGORIES array for 5 tracks
- [x] AGENT_CATEGORY_MAP for all 9 real agent packages
- [x] Admin console overview page (/admin) with stats and nav blocks
- [x] README updated with V0.7B version info, /admin route, i18n mention
- [x] QA_CHECKLIST.md updated with V0.7B checks
- [x] DEMO_WALKTHROUGH.md updated with /admin route
- [x] smoke:product-ux smoke script added
- [x] .env.example has DO_NOT_COMMIT placeholder
- [x] No .env in git, no storage artifacts tracked

## V0.7A — Market Matrix & Multi-Track Real Agents
- [x] AGENT_SELECTION_MATRIX.md — market matrix documentation
- [x] MULTI_VERTICAL_AGENT_ROADMAP.md — multi-vertical roadmap documentation
- [x] 5 product tracks defined (Developer, Document, Content, Sales, Vertical)
- [x] 8 real agent packages across 5 tracks (3 original + 5 new)
- [x] /real-agents page redesigned with track-based organization
- [x] README updated with Five Product Tracks section
- [x] smoke:market strategy smoke script
- [x] smoke:expanded-real-agents smoke script
- [x] QA_CHECKLIST.md updated with V0.7A checks
- [x] COMMERCIALIZATION_ANALYSIS.md updated with five tracks positioning
- [x] SEED_USER_TRIAL_PLAYBOOK_V0_7.md updated with new user groups
- [x] Homepage hero subtitle updated for new positioning

## V0.7 — Seed User Trial & Demo Polish
- [ ] Domain & brand prep (agenthr.cn + getagenthr.com, 2 domains max)
- [ ] Seed user trial playbook (20 users, 3 groups)
- [ ] Seed user feedback form (13 fields)
- [ ] Seed user invitation copy (3 templates)
- [ ] Real agent package polish (trial use case sections, professional boundaries)
- [ ] /demo route in floating nav pill
- [ ] smoke:seed-trial readiness script
- [ ] Domain cost ceiling: $30 total

## V0.6 — Demo Cloud Deployment Prep
- [x] Demo data freeze (58 mock agents + 3 real agent packages)
- [x] Real Agent Packages (Senior Code Reviewer / Contract Analyst / Marketing Strategist)
- [x] Demo walkthrough documentation
- [x] SQLite to Postgres migration plan
- [x] Cloud deployment plan (not executed, planned)
- [x] Deployment security checklist
- [x] Docker build + compose configuration
- [x] Deployment documentation set

## V0.2 — Basic Platform
- [ ] 用户注册 / 登录（NextAuth.js）
- [ ] Agent 创建和编辑（Admin）
- [ ] Agent 搜索（全文检索）
- [ ] Agent 版本管理
- [ ] Tag 系统
- [ ] 角色权限（Admin / User）
- [ ] 迁移到 PostgreSQL

## V0.3 — Community Features
- [ ] Agent 评分和评论
- [ ] Agent 收藏和分享
- [ ] 支付 / 订阅集成
- [ ] 开发者 Dashboard
- [ ] API (REST)
- [ ] 国际化 (i18n)
- [ ] Agent 使用统计

## V1.0 — Agent Runtime
- [ ] Agent 执行沙箱
- [ ] API Key 管理（加密存储）
- [ ] R3/R4 Agent 支持（需审批）
- [ ] 执行审计日志
- [ ] 成本追踪
- [ ] 企业 SSO

## 永不做 (Never)
- 金融自动交易（监管红线）
- 医疗诊断（监管红线）
- 法律结论（监管红线）
- 无人工审核的全自动高风险决策
