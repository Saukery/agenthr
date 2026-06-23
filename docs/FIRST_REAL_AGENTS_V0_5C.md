# FIRST_REAL_AGENTS_V0.5C

## 概述

V0.5C 是 AgentHR 首批三个真实可部署 Agent 包的发布版本。这三个 Agent 从目录模板升级为完整交付包（含 `agent.yaml`、`system_prompt.md`、`workflow.md`、`install.md`、`risk_card.md`、`evals/`、`examples/`、`knowledge/`）。

## 三 Agent 定位

| Agent | slug | 目标用户 | 核心能力 |
|-------|------|----------|----------|
| Claude Code Workorder Reviewer | senior-code-reviewer | Claude Code 重度用户、AI 代理运营者 | 审核 Work Order 的清晰度、红线合规、提交安全和风险覆盖 |
| Construction Claim Reviewer | construction-claim-agent | 建筑公司、项目监理、法律顾问 | 审核工程索赔文档（FIDIC 标准）、评估索赔合理性、识别风险点 |
| Contract Risk Summarizer | contract-analyzer | 法务、合规官、商务负责人 | 自动分析合同条款、标注风险点、生成结构化摘要 |

## 用户画像

### 1. Claude Code Workorder Reviewer
- **画像**: 技术负责人 / AI 运营者 / Claude Code 重度用户
- **痛点**: Work Order 不清晰导致 Agent 执行偏差、安全红线遗漏、提交策略不清
- **场景**: 日常 Agent Work Order 审核、高风险变更前的审查环节
- **交付物**: PASS/CONDITIONAL/FAIL 评估 + 修订版 Work Order

### 2. Construction Claim Reviewer
- **画像**: 建筑项目经理 / 索赔专家 / 法律顾问
- **痛点**: 工程索赔文档量大、FIDIC 标准复杂、人工审查耗时
- **场景**: 分包商索赔初审、变更令评估、工期延误分析
- **交付物**: 索赔评估报告 + 推荐行动方案

### 3. Contract Risk Summarizer
- **画像**: 公司法务 / 合规官 / 商务合同负责人
- **痛点**: 合同条款繁多、风险点易遗漏、多份合同对比困难
- **场景**: 供应商合同审查、NDA 快速评估、合同模板合规检查
- **交付物**: 风险摘要 + 标注条款 + 修改建议

## 使用场景

1. **直接下载部署**: 用户付费后下载完整包，按 `install.md` 部署到本地环境
2. **API 调用**: 通过 AgentHR Runtime API 调用（R1 风险等级，只读）
3. **平台集成**: 作为 Claude Code Skill、Cursor Rule、Dify Plugin 等形式交付
4. **企业私有库**: 企业购买后部署到私有环境，不依赖 AgentHR 云服务

## 交付形式

- `claude-code-skill`: 作为 Claude Code 自定义 Skill 安装
- `cursor-rule`: 作为 Cursor 项目规则（.cursor/rules/）
- `dify-plugin`: 作为 Dify 平台插件
- `mcp-server`: 作为 MCP Server 集成到支持的客户端

## 风险边界

| Agent | 风险等级 | 限制 |
|-------|---------|------|
| Workorder Reviewer | R1 (只读) | 仅读取文件，不写不执行 |
| Construction Claim | R1 (只读) | 仅读取文件，不写不执行 |
| Contract Risk | R1 (只读) | 仅读取文件，不写不执行 |

所有三个 Agent 均为 R1（只读访问），无外部 API 调用、无文件写入、无网络请求。适合 MVP 直接开放。

## 下一批 12 个 Real Agent 路线图

| 批次 | Agents | 预计发布 |
|------|--------|---------|
| 1 | Finance Compliance Checker, Healthcare Admin Assistant, NDA Reviewer | V0.6A |
| 2 | DevOps Incident Responder, Customer Support QA, SEO Content Optimizer | V0.6B |
| 3 | Resume Screener Pro, GDPR Compliance Checker, Supply Chain Auditor | V0.6C |
| 4 | ESG Report Writer, IT Security Auditor, Multi-language Translator Pro | V0.7A |

## 质量门禁

每个 Real Agent Package 必须通过:
1. `package-validator` 自动校验（agent.yaml 字段、必需文件、禁止文件、危险脚本）
2. `smoke-real-agent-packages` 冒烟测试（结构化文件检查、eval_cases.json 合法性）
3. 人工 Review（README 完整性、示例质量、风险声明清晰度）
4. 签名校验（确保包未被篡改）
