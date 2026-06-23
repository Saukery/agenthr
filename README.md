# AgentHR — AI 数字员工人才库

V0.4 Developer Platform — 可浏览、可筛选、可展示、可调用的 AI Agent 目录 + Agent-to-Agent Runtime。

## 本地启动

```bash
# 1. 安装依赖
pnpm install

# 2. 初始化数据库
pnpm db:push
pnpm db:seed

# 3. 启动开发服务器
pnpm dev
# → http://127.0.0.1:3100

# ⚠️ 端口分配：quant-mini 固定使用 3000，AgentHR 固定使用 3100
# 禁止 AgentHR 使用 3000 端口

# 4. 构建生产版本
pnpm build
pnpm start
```

## 页面路由

| 路由 | 页面 | 说明 |
|------|------|------|
| `/` | 首页 | 项目概览、快速入口 |
| `/agents` | Agent 列表 | 可按岗位/行业/工具/风险等级筛选 |
| `/agents/[slug]` | Agent 详情 | 完整信息、亮点、用例 |
| `/roles/[role]` | 岗位分类 | 按岗位浏览 Agent |
| `/industries/[industry]` | 行业分类 | 按行业浏览 Agent（金融/医疗/法律含合规提示） |
| `/tools/[tool]` | 工具分类 | 按工具/平台浏览 Agent |
| `/risk-levels` | 风险等级 | R0-R4 五级风险体系说明 |
| `/docs/[slug]` | 文档 | package-spec / risk-levels / mvp-boundary |
| `/demo` | Demo | V0.7 seed user trial demo experience |
| `/developers` | Developer Platform | Runtime API、文档、API Keys、Usage |
| `/developers/docs` | API 文档 | 集成指南和 SDK 示例 |
| `/developers/api-keys` | API Key 管理 | 创建和管理 API Key |
| `/developers/usage` | 用量统计 | API 调用统计和账单 |
| `/admin/agents` | Admin | 只读 mock 数据展示 |

## MVP 边界

### ✅ 当前版本 (V0.7 — Seed User Trial)
- 4 new docs: domain strategy, trial playbook, feedback form, invitation copy
- 3 real agent packages polished with trial use cases and professional boundaries
- `/demo` route in floating nav pill
- `smoke:seed-trial` readiness script
- Domain & brand preparation (agenthr.cn + getagenthr.com)

### ✅ 上一个版本 (V0.6 — Demo Cloud Deployment)
- 50+ Mock Agent 模板浏览
- 岗位/行业/工具/风险等级四维筛选
- Agent 详情展示（亮点、用例、工具集）
- 风险等级体系（R0-R4）
- 金融/医疗/法律行业合规提示
- Admin 只读数据展示
- Developer Platform (/developers, /developers/docs, /developers/api-keys, /developers/usage)
- Agent-to-Agent Runtime API (mock, 5 endpoints)
- R3/R4 API blocking (call returns 403)
- AgentHR Skill 定义
- MCP Server mock (5 tools)
- SDK 示例 (cURL / TypeScript / Python)

### ❌ 不包含
- 真实支付、用户注册、Agent 上传
- 真实 Agent 执行、API Key 托管
- 金融自动交易、医疗诊断、法律结论
- Admin CRUD 操作

详见 `docs/MVP_BOUNDARY.md`

## 数据结构

```
Agent ──┬── Role (岗位: 10 种)
        ├── Industry (行业: 10 种)
        ├── RiskLevel (风险: R0-R4)
        └── Tool (工具: 8 种, 多对多)
```

详见 `prisma/schema.prisma`

## 技术栈

| 组件 | 选择 | 备注 |
|------|------|------|
| 框架 | Next.js 14 | App Router |
| 语言 | TypeScript | 严格模式 |
| 样式 | TailwindCSS | |
| ORM | Prisma | |
| 数据库 | SQLite | MVP 本地 |
| 目标 DB | PostgreSQL | 生产预留 |
| 包管理 | pnpm | |

## 后续计划

- **V0.7** — Seed User Trial & Demo Polish、域名准备、Agent 包优化、/demo 路由 ✅
- **V0.6** — Demo Cloud Deployment Prep、真实 Agent 包、Demo 文档 ✅
- **V0.4** — Developer Platform、Runtime API mock、AgentHR Skill、MCP Connector ✅
- **V0.2** — 用户系统、Agent CRUD、搜索、PostgreSQL 迁移
- **V0.3** — 评分评论、支付、API、国际化
- **V1.0** — Agent 执行沙箱、API Key 管理、审计日志

详见 `docs/ROADMAP.md`

## 质量验证

```bash
pnpm verify    # lint + typecheck + build (全量检查)
pnpm lint      # ESLint only
pnpm typecheck # TypeScript only
pnpm build     # Build only
```

## Docker 演示

```bash
# 1. 构建 Docker 镜像
docker build -t agenthr-demo:latest .

# 2. 启动容器（使用 docker compose）
docker compose up -d

# 3. 访问 http://localhost:3100

# 4. 查看日志
docker compose logs -f

# 5. 停止
docker compose down
```

> 演示模式使用 SQLite，数据库文件通过 volume 持久化。不包含真实支付或 LLM 调用。

## 文档

- [产品设计](docs/PRODUCT_DESIGN.md)
- [Agent 封装规范](docs/AGENT_PACKAGE_V0_1.md)
- [风险等级体系](docs/RISK_LEVELS.md)
- [MVP 边界说明](docs/MVP_BOUNDARY.md)
- [路线图](docs/ROADMAP.md)
- [本地开发指南](docs/LOCAL_DEVELOPMENT.md)
- [QA 检查清单](docs/QA_CHECKLIST.md)
- [合规边界](docs/COMPLIANCE_BOUNDARY.md)
- [V0.6 部署文档集](docs/DEMO_CLOUD_DEPLOYMENT_PLAN.md) — Demo 数据冻结 / 部署计划 / 安全清单 / 演示流程
- [V0.7 种子用户测试文档](docs/SEED_USER_TRIAL_PLAYBOOK_V0_7.md) — 内测流程 / 反馈表单 / 邀请文案 / 域名准备

## 常见问题

**Q: quant-mini 的 3000 端口被 AgentHR 占用了？**
A: AgentHR dev server 固定在 `127.0.0.1:3100`，不会占用 3000。
如果发现 AgentHR 占用 3000，说明使用了错误的启动方式（如直接 `next dev` 而非 `pnpm dev`）。
正确方式：`pnpm dev`，访问 `http://127.0.0.1:3100`。

**Q: 页面显示 "bg-surface-950 class does not exist"？**
A: 使用 `pnpm dev` 启动（不要直接用 `next dev`）。Tailwind 配置文件已正确设置 surface 色板。

## 免责声明

AgentHR V0.1 为目录型 MVP，所有 Agent 数据为 Mock 种子数据，仅供技术评估参考。本产品不提供金融交易、医疗诊断或法律意见。详见 `docs/COMPLIANCE_BOUNDARY.md`。
