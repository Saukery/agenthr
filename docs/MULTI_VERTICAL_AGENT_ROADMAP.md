# Multi-Vertical Agent Roadmap — AgentHR V0.7A

> 战略路线图：五条产品线并行推进，每条线有明确的目标用户、首批 Agent、交付方式、风险等级、付费预期、获客渠道和后续版本规划。

---

## 基本原则

1. **五线并行，不押注单一赛道** — 每条线都有自己的节奏和里程碑
2. **先做开发者，后做行业** — 开发者工具的交付成本最低、反馈周期最短
3. **Construction 是 Demo 线，不是主线** — Industry Vertical 的验证任务，不绑架全局方向
4. **每条线必须有清晰的付费路径** — 不养无变现预期的产品线
5. **V0.7A 种子轮以 AI Workflow 和 Sales/CS 为前锋**

---

## 产品线一览

| # | 产品线 | 目标用户 | V0.7A 种子 Agent | 交付方式 | 风险等级 | 变现预期 |
|---|--------|---------|-----------------|---------|---------|---------|
| 1 | AI Workflow / Developer Agents | 开发者、AI 自动化用户 | workorder-reviewer | Download + API | R1-R2 | 高（工具类付费习惯成熟）|
| 2 | Document / Contract / Business Agents | 中小企业、PM、采购 | contract-risk-summarizer | Download + API | R1 | 中高（SaaS 付费习惯培养中）|
| 3 | Content / E-commerce / New Media Agents | 内容创作者、电商运营、市场 | xiaohongshu-content-planner | Download | R1 | 中（按效果付费更可行）|
| 4 | Sales / Customer Service / Operations Agents | 销售团队、客服团队 | sales-followup, customer-ticket-router | API | R1 | 高（企业级付费意愿强）|
| 5 | Industry Vertical Agents | 建筑、法律、医疗等垂直行业 | construction-claim-reviewer | Download + API | R1 | 中（行业客户预算大但决策链长）|

---

## Track 1: AI Workflow / Developer Agents

### 目标用户
- 个人开发者 / 小团队 / DevOps / AI 应用开发者
- 典型画像：25-35 岁，日常使用 Claude/GitHub Copilot，月均工具订阅支出 100-500 RMB
- 使用场景：代码审查、工单分配、CI/CD 集成

### 首批 Agent（规划 5 个）

| 优先级 | Agent | 交付方式 | 预计开发周期 | 说明 |
|--------|-------|---------|------------|------|
| P0 | workorder-reviewer | Download + API | 已完成 | V0.7A 主力种子 Agent |
| P1 | commit-reviewer | Download + API | 4 周 | 代码 diff 审查，与 workorder-reviewer 捆绑交付 |
| P2 | code-reviewer (full) | Download + API | 6 周 | 全量代码审查（非仅 diff），需集成 GitHub/GitLab |
| P3 | PR-summarizer | API | 4 周 | PR 自动摘要 + 变更影响分析 |
| P4 | environment-validator | Download | 6 周 | 环境配置检查、依赖冲突检测 |

### 交付方式
- **Download（主）**: CLI 工具，pip/npm 安装，本地运行
- **API（辅）**: 提供 REST API，适合 CI/CD 集成

### 风险等级: R1-R2
- 低合规风险，工具类产品出错后果有限
- R2 风险点：commit-reviewer 可能漏掉安全漏洞（需免责声明 + 人工复核提示）

### 付费预期与获客渠道

| 方式 | 预期月费(RMB) | 获客渠道 | CAC 预估 |
|------|-------------|---------|---------|
| 个人订阅 | 49-99/月 | GitHub / 开发者社区 / V2EX / Twitter | 极低（自然流量）|
| 团队订阅 | 499-999/月(5-10 人) | 技术博客 / 开源项目赞助 / 开发者 Meetup | 低 |
| 企业定制 | 议价 | 开发者关系 / 技术 Partner | 中 |

### V0.8 / V0.9 扩展

| 版本 | 扩展方向 |
|------|---------|
| V0.8 | 增加 PR-summarizer、IDE 插件（VS Code），与 GitHub Marketplace 集成 |
| V0.9 | 支持自托管（Docker）、workflow 编排（多 Agent 链式调用）|

---

## Track 2: Document / Contract / Business Agents

### 目标用户
- 中小企业采购/法务/PM/产品
- 典型画像：30-45 岁，熟悉但不一定精通数字化工具，月均企业软件预算 500-2000 RMB
- 使用场景：合同风险审查、会议纪要、报价对比

### 首批 Agent（规划 5 个）

| 优先级 | Agent | 交付方式 | 预计开发周期 | 说明 |
|--------|-------|---------|------------|------|
| P0 | contract-risk-summarizer | Download + API | 已完成 Demo | V0.7A 完成 Construction 场景验证，V0.8 扩展通用合同 |
| P1 | meeting-notes-action | Download | 4 周 | 会议录音/文字稿 → 行动项，适合 PM 团队 |
| P2 | quote-comparison | API | 6 周 | 供应商报价对比 + 自动推荐 |
| P3 | contract-clause-suggester | Download + API | 8 周 | 根据历史合同推荐条款 |
| P4 | document-diff-reviewer | Download | 4 周 | 多版本文档差异审查 |

### 交付方式
- **Download（主）**: 桌面应用/CLI，数据本地处理，满足企业数据安全要求
- **API（辅）**: 云端处理，适合无敏感数据的场景

### 风险等级: R1
- 注意：合同类场景因 R3 扣分在种子轮不利，但在有免责声明 + 人工复核机制下实际运营风险可控
- R1 的前提：明确标注"AI 辅助，非法律建议"，提供人工复核 checklist

### 付费预期与获客渠道

| 方式 | 预期月费(RMB) | 获客渠道 | CAC 预估 |
|------|-------------|---------|---------|
| 单次使用 | 9.9-29.9/次 | 搜索引擎（"合同风险审查"/"合同审查工具"）| 中 |
| 月订阅 | 199-499/月 | 企业微信/钉钉应用市场 / 中小企业 SaaS 平台 | 中高 |
| API 按量 | 0.5-2/次调用 | 采购 SaaS 平台集成 | 中 |

### V0.8 / V0.9 扩展

| 版本 | 扩展方向 |
|------|---------|
| V0.8 | 跨行业合同模板（建筑 → 金融/采购/服务），增加 meeting-notes-action、quote-comparison |
| V0.9 | 合同条款数据库（用户可训练自己的条款偏好），支持合同对比 + 版本管理 |

---

## Track 3: Content / E-commerce / New Media Agents

### 目标用户
- 新媒体运营、电商运营、市场文案、内容创作者
- 典型画像：22-35 岁，日常使用小红书/抖音/淘宝，对 AI 工具接受度高，月均工具支出 50-300 RMB
- 使用场景：内容规划、文案生成、产品卖点提取

### 首批 Agent（规划 5 个）

| 优先级 | Agent | 交付方式 | 预计开发周期 | 说明 |
|--------|-------|---------|------------|------|
| P0 | xiaohongshu-content-planner | Download | 已完成 Demo | V0.7A 进入种子轮 |
| P1 | product-selling-point-extractor | Download | 4 周 | 电商产品描述 → 卖点结构化 |
| P2 | content-calendar-planner | Download | 4 周 | 多平台内容日历编排 |
| P3 | copywriting-polisher | Download | 2 周 | 文案润色 + 风格检查 |
| P4 | seo-keyword-extractor | Download | 4 周 | 文章关键词 + 元描述生成 |

### 交付方式
- **Download（主）**: 本地工具，适合内容创作者的工作流
- 不优先做 API — 内容创作者对 API 无感知

### 风险等级: R1
- 内容类产品风险极低，出错代价小（最多改文案）
- 无合规风险、无数据敏感问题

### 付费预期与获客渠道

| 方式 | 预期月费(RMB) | 获客渠道 | CAC 预估 |
|------|-------------|---------|---------|
| 免费增值 | 0（基础）/ 49-99（Pro）| 小红书/抖音内容号 / 电商社群 | 低（内容自引流）|
| 按效果分账 | 内容产出的佣金分成 | KOL/KOC 合作推广 | 中（分账模式）|
| 企业版 | 299-599/月 | 电商 SaaS 平台 | 中 |

### V0.8 / V0.9 扩展

| 版本 | 扩展方向 |
|------|---------|
| V0.8 | 多平台支持（抖音/微信视频号/淘宝内容），增加 product-selling-point-extractor、copywriting-polisher |
| V0.9 | AI 风格定制（学习用户写作风格）、批量排期、数据看板 |

---

## Track 4: Sales / Customer Service / Operations Agents

### 目标用户
- 销售团队、BD、客服团队、SaaS 公司运营
- 典型画像：28-40 岁，企业软件使用者为主，团队预算 1000-5000 RMB/月
- 使用场景：销售跟进、客诉路由、客户旅程管理

### 首批 Agent（规划 5 个）

| 优先级 | Agent | 交付方式 | 预计开发周期 | 说明 |
|--------|-------|---------|------------|------|
| P0 | sales-followup | API | 6 周 | 销售跟进提醒 + 推荐 action，集成 CRM |
| P1 | customer-ticket-router | API | 4 周 | 工单智能路由 + 分级，集成 Zendesk/DingTalk |
| P2 | customer-sentiment-monitor | API | 8 周 | 客服对话情感分析 + 预警 |
| P3 | sales-pitch-generator | Download | 6 周 | 根据客户画像生成销售话术 |
| P4 | onboarding-automator | API | 8 周 | 新客户引导流程自动化 |

### 交付方式
- **API（主）**: 必须集成企业现有系统（CRM/客服平台），API 是最低摩擦方式
- Download 仅做数据预处理/后处理

### 风险等级: R1
- 客户服务类 Agent 出错后果有限，但需保证路由准确率 >90%
- sales-followup 的合规风险低（仅建议，不做自动执行）

### 付费预期与获客渠道

| 方式 | 预期月费(RMB) | 获客渠道 | CAC 预估 |
|------|-------------|---------|---------|
| 按坐席付费 | 99-299/坐席/月 | Salesforce/Zendesk 集成市场 | 中高（需对接）|
| API 按量 | 0.1-0.5/次调用 | 企业微信服务商 / 企业 SaaS 渠道 | 中 |
| 年度合同 | 议价（通常 20k-100k/年）| 销售代理 / 渠道 Partner | 高 |

### V0.8 / V0.9 扩展

| 版本 | 扩展方向 |
|------|---------|
| V0.8 | 完成 sales-followup、customer-ticket-router 种子轮验证，集成 2-3 个主流平台 |
| V0.9 | 全渠道客服工作台（邮件/IM/电话统一路由）、客户旅程 AI 编排 |

---

## Track 5: Industry Vertical Agents

### 目标用户
- 建筑承包商、项目经理、法务顾问、工程管理
- 典型画像：35-50 岁，行业资深但数字化意愿中等，预算 500-2000 RMB/项目
- 使用场景：索赔审查、合规检查、变更管理

### 首批 Agent（规划 5 个）

| 优先级 | Agent | 交付方式 | 预计开发周期 | 说明 |
|--------|-------|---------|------------|------|
| P0 | construction-claim-reviewer | Download + API | 已完成 Demo | V0.7A Demoday 演示用 |
| P1 | construction-compliance-checker | Download | 8 周 | 施工合规检查清单 + AI 分析 |
| P2 | construction-contract-differ | Download | 6 周 | 合同变更差异追踪 |
| P3 | legal-backup-agent | API | 12 周 | 法律文档备查（非法律建议）|
| P4 | medical-doc-summarizer | Download | 12 周 | 医疗文档摘要（非诊断，仅信息整理）|

### 交付方式
- **Download（主）**: 行业数据敏感，本地处理为佳
- **API（辅）**: 非敏感场景可用

### 风险等级: R1（明确标注非法律/非医疗建议的前提下）
- 虽然场景涉及垂直行业，但所有输出限定为"信息整理/摘要/备查"，不提供专业判断
- 必须有显式免责声明 + 人工复核机制

### 付费预期与获客渠道

| 方式 | 预期月费(RMB) | 获客渠道 | CAC 预估 |
|------|-------------|---------|---------|
| 项目制 | 500-2000/项目 | 行业协会 / 行业媒体 / 行业展会 | 高 |
| 年订阅 | 3000-8000/年 | 行业 SaaS 平台 / 咨询公司合作 | 高 |
| API 集成 | 议价 | 大型系统集成商 | 极高 |

### V0.8 / V0.9 扩展

| 版本 | 扩展方向 |
|------|---------|
| V0.8 | 完成 Demoday 反馈闭环，决定 Construction 线是否继续投入 |
| V0.9 | 如果 Construction 验证通过，扩展至建筑全链条（招标/设计/施工/验收）|

---

## 五条线的 V0.7A 种子轮投入分配

| 产品线 | V0.7A 投入占比 | 种子轮目标 | 里程碑 |
|--------|--------------|-----------|--------|
| AI Workflow / Developer | 40% | 验证 API + Download 双模式，5-10 个付费客户 | W4: 首个付费客户 |
| Document / Contract / Business | 20% | 完成 Construction 场景验证，收集反馈（暂不追求付费）| W6: Demo Review |
| Content / E-commerce / New Media | 15% | 3-5 个免费试用用户，验证内容质量 | W4: 首个试用反馈 |
| Sales / Customer Service / Ops | 20% | 1-2 个 SaaS 公司 Pilot 客户 | W8: 首个进入生产环境 |
| Industry Vertical | 5% | Demoday 演示就绪 | W6: Demoday Ready |

### 投入分配原则

1. **开发者线占 40%** — 交付成本最低、反馈最快、付费习惯最成熟，种子轮优先
2. **Sales/CS 线占 20%** — 企业级付费意愿强，但集成成本高、周期长
3. **文档线占 20%** — 合同场景有 R3 惩罚但在免责声明下可控，主要做 Construction 验证
4. **内容线占 15%** — 获客渠道依赖 KOL，种子轮不追求收入
5. **行业线占 5%** — 纯 Demo 用途，不投入资源做客户获取

---

## 跨线协同机会

| 协同点 | 涉及产品线 | 说明 |
|--------|-----------|------|
| 合同 + 内容 | Track 2 + Track 3 | 合同条款 → 内容创作（如"合同知识科普"）|
| 开发者 + 行业 | Track 1 + Track 5 | 行业 Agent 的底层引擎复用 Developer 线的基础设施 |
| Sales + 文档 | Track 4 + Track 2 | Sales 场景的合同审查需求联动 |
| 内容 + Sales | Track 3 + Track 4 | 新媒体内容 → 销售线索转化跟踪 |

---

## V0.7B.2 Update — Unified Agent Marketplace

All agents (mock + real packages) are now discoverable through the unified **/agents** marketplace, not a separate /real-agents page. The /agents page supports filtering by `?status=ready` to show only real, deliverable agent packages. This consolidation ensures a single discovery path across all five product tracks.

*本文档对应 AgentHR V0.7A 产品线战略，每条线的具体 Agent 开发排期和人员投入见 Product Roadmap 执行层文档。更新需经产品委员会讨论。*
