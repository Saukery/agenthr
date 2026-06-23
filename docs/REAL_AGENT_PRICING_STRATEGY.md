# REAL_AGENT_PRICING_STRATEGY — V0.5C

## 定价原则

1. **成本加成 + 价值定价**: 基础价格覆盖模型成本 + 平台费用，溢价反映 Agent 的专业价值
2. **分级定价**: 按 Risk Level、专业度和使用量分级
3. **透明可预期**: 无隐藏费用，开发者可提前计算成本
4. **激励生态**: 创作者分成鼓励高质量 Agent 开发

---

## 一、Download Pricing（买断制）

用户下载 Agent 包到本地部署，一次购买永久使用（不包含后续大版本升级）。

| Tier | 价格 (CNY) | 适用 Agent | 包含 |
|------|-----------|-----------|------|
| Free | ¥0 | 基础 Agent（R0, 部分 R1） | Agent 包 + 基础文档 |
| Standard | ¥99 | 专业 Agent（R1, 部分 R2） | Agent 包 + 完整文档 + 示例集 |
| Premium | ¥299 | 高级 Agent（R2, 专业领域） | Agent 包 + 文档 + 示例 + Eval 用例集 |
| Enterprise | ¥999+ | 高价值 Agent（R3+, 合规敏感） | 全量包 + 合规文档 + 专属支持 |

### V0.5C 定价建议
| Agent | Tier | 价格 |
|-------|------|------|
| Claude Code Workorder Reviewer | Standard | ¥99 |
| Construction Claim Reviewer | Premium | ¥299 |
| Contract Risk Summarizer | Standard | ¥99 |

---

## 二、API Per-Call Pricing（按次计费）

通过 AgentHR Runtime API 调用 Agent，按次扣费。

| Agent Risk Level | 每次调用 (CNY) | 说明 |
|-----------------|---------------|------|
| R0 (Prompt Only) | ¥0.05 | 纯文本生成，低模型成本 |
| R1 (Read-only) | ¥0.10 | 读文件/API，中等模型成本 |
| R2 (Workspace Write) | ¥0.30 | 工作区操作，高模型成本 |
| R3 (External Action) | ¥0.50 | 外部 API 调用，含审计成本 |
| R4 (Regulated) | 按需报价 | 合规审查 + 人工监督成本 |

### 套餐

| 套餐 | 月费 | 包含调用数 | 超额单价 |
|------|------|-----------|---------|
| Free | ¥0 | 100 次/月 | N/A |
| Pro | ¥99 | 5,000 次/月 | ¥0.08/次 |
| Team | ¥499 | 50,000 次/月 | ¥0.05/次 |
| Enterprise | 定制 | 定制 | 定制 |

---

## 三、Bundle Pricing（打包优惠）

| Bundle | 包含 Agent | 价格 | 折扣 |
|--------|-----------|------|------|
| Code Review Bundle | Code Reviewer + Workorder Reviewer | ¥149 | 25% off |
| Construction Bundle | Construction PM + Claim Reviewer | ¥499 | 33% off |
| Legal Starter | Contract Risk Summarizer + Legal Doc Reviewer | ¥149 | 25% off |
| Enterprise Bundle | 全部当前 Agent + 优先支持 | 定制 | 定制 |

---

## 四、Enterprise Private Library（企业私有库）

企业级方案，适合需要私有化部署的组织。

| Tier | 价格/年 | 包含 |
|------|---------|------|
| Starter | ¥9,999 | 50 个 Agent 许可 + 基础支持 |
| Business | ¥29,999 | 200 个 Agent 许可 + 优先支持 + 定制 Agent 开发 |
| Enterprise | ¥99,999+ | 无限 Agent + 专属支持 + SLA + 合规报告 + 私有云部署 |

---

## 五、Early-Bird Pricing（早鸟价）

V0.5C 到 V0.6 期间限时优惠。

| 优惠 | 折扣 | 条件 |
|------|------|------|
| Seed User Discount | 免费使用 3 个月 API | 20 名种子用户专属 |
| Early Adopter | 所有 Download 定价 5 折 | 前 100 名注册开发者 |
| Launch Week | 所有 Bundle 额外 8 折 | V0.5C 发布后 7 天内 |

---

## 六、Creator Revenue Share（创作者分成）

鼓励第三方开发者通过 AgentHR 平台发布 Real Agent Package。

| 渠道 | 创作者分成 | 平台分成 | 说明 |
|------|-----------|---------|------|
| Download Sale | 70% | 30% | 创作者获得下载收入的 70% |
| API Call | 60% | 40% | 创作者获得 API 调用收入的 60%（覆盖模型+平台成本） |
| Enterprise Bundle | 50% | 50% | 企业大包中按比例分配（含合规审计成本） |

### 支付方式
- 月结（当月收入 > ¥500 时支付）
- 支持支付宝 / 微信 / 银行转账
- 平台扣除代缴税款

---

## 七、Model Cost / Platform Fee Principles

### 模型成本计算
| 模型 | 输入成本 (per 1K tokens) | 输出成本 (per 1K tokens) | 基准 |
|------|------------------------|-------------------------|------|
| Claude Haiku | $0.00025 | $0.00125 | 适用于 R0-R1 简单任务 |
| Claude Sonnet | $0.003 | $0.015 | 适用于 R1-R2 标准任务 |
| Claude Opus | $0.015 | $0.075 | 适用于 R3+ 高复杂度任务 |

### 平台费用构成
| 费用项 | 比例 | 说明 |
|--------|------|------|
| 模型推理 | 40-60% | 按实际调用模型和 token 用量计算 |
| 平台运营 | 15-20% | 服务器、存储、CDN、监控 |
| 合规审计 | 5-10% | R3/R4 Agent 的人工审查和日志审计 |
| 支付处理 | 2-3% | 第三方支付网关手续费 |
| 营销与获客 | 5-10% | 市场推广、内容运营 |
| 利润 | 10-20% | 平台可持续运营 |

### 定价公式（API 调用）
```
API Price = (Model Cost × 1.2) + Platform Fee + Risk Premium
```
- Model Cost: 平均每次调用的模型推理成本 × 1.2 容差系数
- Platform Fee: 固定 ¥0.02/次（覆盖运维基础设施）
- Risk Premium: R0=¥0, R1=¥0.01, R2=¥0.05, R3=¥0.15, R4=按需评估
