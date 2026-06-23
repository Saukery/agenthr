# Agent Selection Matrix — AgentHR V0.7A

> 战略目的：用 10 维量化评分替代"按行业挑 Agent"的直觉驱动决策，为 V0.7A 种子轮筛选可验证、可交付、有付费意愿的首批客户。

---

## 1. 为什么不用"按行业选 Agent"？

直觉上，"做工程的就推建筑 Agent，做电商的就推内容 Agent"是最自然的思考方式。但行业标签有以下缺陷：

| 缺陷 | 后果 |
|------|------|
| 行业内付费意愿差异极大 | 头部 SaaS 用户 vs 个体户 vs 传统企业，同样的 agent 效果天差地别 |
| 行业内数字成熟度不均衡 | 一个行业的平均成熟度不代表目标客户群体的成熟度 |
| 无法区分"想要"和"能买" | 行业标签只能反映需求方向，不能反映采购能力、合规约束、交付成本 |
| 掩盖 Agent 本身的天生差异 | 有些 Agent 天然适合 API 交付，有些天然适合下载安装，行业视角不会暴露这个区别 |
| 无法跨行业复用 | 合同风险审查在建筑/金融/采购都需要，但按行业选会被锁定在单一赛道 |

### 我们的解法

放弃"行业 × 功能"的二维矩阵，改用 **10 维量化评分**。每个 candidate agent 在 10 个维度上打分（1-5），再乘下 R3/R4 惩罚，最终得分决定入选优先级。

核心逻辑：
- 同一行业的不同客户群体可能分数差异巨大 → 我们需要按客户群体打分，而不是按行业打分
- 同一个 Agent 在不同客户群体上的得分不同 → 选出得分最高的客户-Agent 组合作为种子轮目标
- 得分不是终局判断 → 只是 V0.7A 种子轮筛选的依据，后续迭代会调整权重

---

## 2. Construction 是垂直 Demo，不是唯一主线

Contract Risk Summarizer 从 Construction 场景切入，但这**不意味着 AgentHR 的路线是"做建筑业 Agent"**。

澄清以下事实：

| 事项 | 实情 |
|------|------|
| Construction 的角色 | V0.7A 的**落地验证 Demo**，用于检验验收交付流程、客户反馈闭环、定价模型 |
| Demoday 的导向 | Construction demo 展示的是**垂直领域 Agent 的构建和运营能力**，展示的是 AgentHR 平台本身的能力，不是公司的行业定位 |
| 长期主线 | **五条产品线并行**（见 MULTI_VERTICAL_AGENT_ROADMAP.md），Construction 只是 Industry Vertical 中的一条子线 |
| 为什么先选 Construction | 因为 1）数据可得（合同文本公开/半公开），2）结果可验证（人工 review 即可），3）合规风险可控（无敏感数据）|
| Construction 之后的扩展 | 成熟后复制到金融合同、采购合同、服务合同，跨行业收割 |

评分表里，Construction Claim Reviewer 只是 10 个候选之一。它的得分**可能不是最高**，也不应该被优先推。

---

## 3. 10 维评分体系

### 维度定义（每个维度 1-5 分）

| # | 维度 | 评分标准 | 1 分 | 5 分 |
|---|------|---------|------|------|
| 1 | 用户年轻度 | 目标用户平均年龄/技术接受度 | 50+ / 抗拒数字化 | 25-35 / 数字原住民 |
| 2 | 数字成熟度 | 企业内已有数字化工具占比 | 零数字化 | 全 SaaS 工作流 |
| 3 | 任务频率 | 该 Agent 处理的任务发生频率 | 季度/年度 | 每日/实时 |
| 4 | 付费意愿 | 目标客户为此类问题付费的历史证据 | 无付费习惯 | 已有类似付费 |
| 5 | 结果可验证性 | Agent 输出能否被客户快速验证 | 黑盒/需专家 | 秒级人工复核 |
| 6 | 合规风险 | 出错后的法律/合规/声誉损失 | 极低 | 致命（反向打分） |
| 7 | 获客难度 | 触达目标客户的成本 | 极高（CAC 很高） | 极低（自然流量/已有渠道） |
| 8 | 复购/接口调用频次 | 客户是否会反复使用 | 一次性 | 每日多次 |
| 9 | 下载适配性 | 是否适合下载/本地部署交付 | 极差（需联网） | 完美适配 |
| 10 | API 调用适配性 | 是否适合 API/云端交付 | 极差（需离线） | 完美适配 |

### 特别规则：R3/R4 自动降分

- 如果目标客户处于 **R3（高风险行业）** 或 **R4（强监管行业）**，总分 **自动扣除 10 分**
- R1（低风险）、R2（中等风险）不触发降分
- 合规风险维度（维度 6）是主观评分，R3/R4 降分是客观规则，两者不重复计算但叠加适用
- 判定标准：
  - **R1**: 通用办公、内容创作、开发者工具
  - **R2**: 常规业务流程外包、非敏感数据处理
  - **R3**: 涉及合同/法律责任、财务建议、医疗建议
  - **R4**: 金融交易、法律代理、医疗诊断、政府决策

---

## 4. 10 个 Candidate Agent 评分表

### Scoring Key

| 维度 | 权重系数（暂定） |
|------|-----------------|
| 所有维度 | 等权（1x），后续迭代可调 |
| R3/R4 惩罚 | -10（绝对扣分） |

### 评分表

| # | Agent | 客户画像 | 年轻度 | 数字成熟度 | 任务频率 | 付费意愿 | 可验证性 | 合规风险(反向) | 获客难度 | 复购频次 | 下载适配 | API适配 | RAW SUM | R3/R4 | **FINAL** |
|---|-------|---------|--------|-----------|---------|---------|---------|--------------|---------|--------|--------|--------|---------|-------|----------|
| 1 | Claude Code Workorder Reviewer | 开发者团队、AI 自动化用户 | 5 | 5 | 5 | 4 | 5 | 5 | 4 | 5 | 5 | 5 | 48 | R1 | **48** |
| 2 | Contract Risk Summarizer | 中小企业采购/法务 | 3 | 3 | 3 | 4 | 4 | 3 | 4 | 3 | 3 | 5 | 35 | R3(-10) | **25** |
| 3 | Construction Claim Reviewer | 建筑承包商/项目经理 | 2 | 2 | 2 | 4 | 3 | 3 | 3 | 2 | 3 | 4 | 28 | R3(-10) | **18** |
| 4 | Meeting Notes Action Agent | 产品经理、项目经理、管理层 | 4 | 4 | 4 | 3 | 5 | 5 | 4 | 5 | 5 | 3 | 42 | R1 | **42** |
| 5 | Xiaohongshu Content Planner | 新媒体运营、市场、电商 | 5 | 4 | 5 | 3 | 4 | 5 | 3 | 4 | 5 | 3 | 41 | R1 | **41** |
| 6 | Sales Follow-up Agent | 销售团队、BD | 3 | 3 | 5 | 4 | 4 | 4 | 3 | 5 | 4 | 4 | 39 | R1 | **39** |
| 7 | Customer Ticket Router | 客服团队、SaaS 公司 | 4 | 4 | 5 | 3 | 5 | 4 | 3 | 5 | 5 | 4 | 42 | R2 | **42** |
| 8 | Quote Comparison Agent | 采购部门、中小企业主 | 3 | 3 | 4 | 4 | 5 | 4 | 4 | 3 | 3 | 5 | 38 | R1 | **38** |
| 9 | Commit Review Agent | 开发者、DevOps | 5 | 5 | 5 | 3 | 5 | 5 | 5 | 5 | 5 | 5 | 48 | R1 | **48** |
| 10 | Product Selling Point Extractor | 电商运营、文案 | 4 | 3 | 4 | 3 | 5 | 5 | 4 | 4 | 5 | 4 | 41 | R1 | **41** |

### 解读

- **RAW SUM 范围**: 28 - 48（满分 50）
- **R3/R4 扣分影响**: Contract Risk Summarizer（-10）和 Construction Claim Reviewer（-10）被显著拉低，说明高风险场景的 Agent 在种子阶段天然处于劣势
- **最高分**: Workorder Reviewer 和 Commit Review Agent 并列 48 分
- **第二梯队**: Meeting Notes Action Agent 和 Customer Ticket Router 并列 42 分
- **R3 选手被惩罚后**: 即使有付费意愿（4 分），Contract Risk Summarizer 也只能排到第 8

---

## 5. 种子轮推荐 Top 5

### 入选 Top 5（按 FINAL Score 排序）

| 排名 | Agent | FINAL Score | 核心优势 | 种子轮定位 |
|------|-------|------------|---------|-----------|
| 1 | Claude Code Workorder Reviewer | 48 | 全维度高分，开发者社区自有流量 | **Lead**: 快速验证 API + Download 双模式交付 |
| 2 | Commit Review Agent | 48 | 全维度高分，开发者刚需 | **Lead**: 与 Workorder Reviewer 捆绑，同一渠道 |
| 3 | Meeting Notes Action Agent | 42 | 可验证性满分，复购预期高 | **Trial**: 找 3-5 个 PM 团队免费试用 |
| 4 | Customer Ticket Router | 42 | 任务频率满分，SaaS 渠道现成 | **Trial**: 找 1-2 个 SaaS 公司付费 Pilot |
| 5 | Product Selling Point Extractor | 41 | 内容赛道低风险高频率 | **Trial**: 适合小红书/电商渠道分账合作 |

### 未入选说明

| Agent | Final Score | 不入选理由 |
|-------|------------|-----------|
| Contract Risk Summarizer | 25 | R3 扣分后太低，种子阶段无法承受合同出错风险；建议 V0.8 再做 |
| Construction Claim Reviewer | 18 | R3 扣分 + 低频 + 低数字成熟度；种子阶段困难；留作 Demoday Demo |
| Sales Follow-up Agent | 39 | 分数尚可，但 Sales 场景的反馈周期太长（销售周期 >30 天），不适合种子轮快速迭代 |
| Quote Comparison Agent | 38 | 季节性强（采购周期），种子轮 4-6 周内难看到复购 |
| Xiaohongshu Content Planner | 41 | 分数不低但内容赛道获客依赖 KOL/投流，种子轮 CAC 压力大；延到 V0.8 |

### Top 5 种子轮 KPI 建议

| Agent | 种子轮客户数 | 收入目标(RMB) | 验证周期 | 核心验证点 |
|-------|------------|-------------|---------|-----------|
| Workorder Reviewer | 5-10 团队 | 15,000-30,000 | 4 周 | API 调用频次、付费转化率 |
| Commit Review Agent | 5-10 团队 | 15,000-30,000 | 4 周 | 与 Workorder Reviewer 捆绑率 |
| Meeting Notes Action Agent | 3-5 团队 | 0（免费试用）| 6 周 | NPS、周活跃率 |
| Customer Ticket Router | 1-2 公司 | 30,000-60,000 | 8 周 | 接入 SLA、客服处理时间减少 |
| Product Selling Point Extractor | 3-5 账号 | 0（分账合作） | 4 周 | 产出内容采用率、质量评分 |

---

## 6. 评分体系的后续迭代

| 版本 | 调整内容 |
|------|---------|
| V0.7A | 等权 10 维 + R3/R4 -10 惩罚 |
| V0.8 | 根据种子轮数据引入加权（如复购频次权重翻倍、获客难度权重减半）|
| V0.9 | 引入时间维度（任务频率的季节性变化）、客户 LTV 预估 |
| V1.0 | 数据驱动：用历史成交数据训练回归模型，取代手工打分 |

---

## 7. V0.7B.2 Update — Agents Unified in /agents Marketplace

Real Agents are no longer displayed on a standalone /real-agents page. All agents (mock + real packages) are now unified in the **/agents** marketplace, filterable by status (`?status=ready` for real packages). The /real-agents compat page is retained for legacy links but no longer advertised in navigation.

This ensures:
- Single source of truth for agent discovery (agent-catalog.ts)
- Consistent filtering by status, category, risk level
- Clear separation between ready/demo/coming-soon agents
- Reduced UX fragmentation between "mock agents" and "real agents"

*本文档对应 AgentHR V0.7A 战略层决策，更新需经产品委员会讨论。*
