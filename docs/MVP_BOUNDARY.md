# MVP 边界说明 — AgentHR V0.1

## 当前版本 (V0.1 Directory MVP)

### ✅ 包含功能
- **Agent 目录浏览**：按岗位/行业/工具/风险等级筛选和浏览 Agent 模板
- **Agent 详情展示**：查看 Agent 的完整信息、亮点、用例和工具列表
- **分类导航**：按岗位、行业、工具三个维度分类浏览
- **风险等级说明**：R0-R4 风险等级的定义和选择指南
- **文档页面**：封装规范、风险体系、MVP 边界说明
- **Admin Mock 页**：只读展示所有 Agent 数据（不含 CRUD 操作）
- **50+ Mock Agent**：覆盖 10 个岗位 × 10 个行业的种子数据

### ❌ 不包含功能
| 功能 | 原因 | 计划版本 |
|------|------|---------|
| 真实支付 / 订阅 | 非 MVP 范围 | V0.3 |
| 用户注册 / 登录 | 非 MVP 范围 | V0.2 |
| Agent 上传 / 发布 | 非 MVP 范围 | V0.2 |
| 真实 Agent 执行 | 安全边界 | V1.0 |
| API Key 管理 | 安全边界 | V1.0 |
| 金融自动交易 | 监管红线 | 永不做 |
| 医疗诊断 | 监管红线 | 永不做 |
| 法律结论 | 监管红线 | 永不做 |
| 真实邮件/短信/飞书发送 | 安全边界 | V1.0（需审批） |
| Agent CRUD | 非 MVP 范围 | V0.2 |
| 用户评论 / 评分 | 非 MVP 范围 | V0.3 |
| Agent 版本管理 | 非 MVP 范围 | V0.2 |
| 搜索（全文检索） | 非 MVP 范围 | V0.2 |
| 国际化 (i18n) | 非 MVP 范围 | V0.3 |

## 技术栈
| 组件 | 选择 | 备注 |
|------|------|------|
| 框架 | Next.js 14 (App Router) | React Server Components |
| 语言 | TypeScript | 严格模式 |
| 样式 | TailwindCSS | Utility-first |
| 数据库 | SQLite (Prisma) | MVP 阶段本地数据库 |
| 目标数据库 | PostgreSQL | 生产环境预留 |
| 包管理 | pnpm | |

## 数据结构
- **Agent**：核心实体，关联 Role/Industry/RiskLevel/Tool
- **Role**：10 个通用岗位
- **Industry**：10 个行业分类
- **Tool**：8 个工具/平台
- **RiskLevel**：R0-R4 风险等级

## 安全边界
1. 所有数据为 Mock 种子数据，不连接真实生产系统
2. 不存储用户数据
3. 不上传文件
4. 不执行任何 Agent 任务
5. Admin 页面只读展示，无 CUD 操作
6. R3/R4 Agent 标注为 Coming Soon / Disabled
