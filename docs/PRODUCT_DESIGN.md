# Agent Product Design — V0.1

## 产品定位
AgentHR 是 AI 数字员工的"人才库"——一个可浏览、可筛选、可展示的 Agent 模板目录。类比传统招聘平台（LinkedIn/Boss 直聘），AgentHR 帮助团队快速发现和评估适合自身场景的 AI Agent 模板。

## 核心理念

### 1. Agent as Employee
每个 Agent 被视为一个"数字员工"：
- 有明确的**岗位**（Role）和职责
- 有**行业**背景和专业领域
- 使用特定的**工具**和平台
- 有清晰的**风险等级**和安全边界

### 2. 三层展示结构
- **目录层**（/agents）：可筛选、可搜索的 Agent 网格
- **详情层**（/agents/[slug]）：Agent 完整信息、亮点、用例
- **分类层**（/roles, /industries, /tools）：按维度浏览

### 3. 风险透明
每个 Agent 必须标注 R0-R4 风险等级：
- R0-R2 作为可用模板展示
- R3-R4 标记为 Coming Soon，仅供技术参考

## 信息架构

```
Home (/) 
├── Agent 目录 (/agents) — 主列表页，带筛选
│   └── Agent 详情 (/agents/[slug]) — 完整信息
├── 岗位分类 (/roles/[role]) — 10 个岗位
├── 行业分类 (/industries/[industry]) — 10 个行业
├── 工具分类 (/tools/[tool]) — 8 个平台
├── 风险等级 (/risk-levels) — R0-R4 说明
├── 文档 (/docs/[slug]) — 封装规范、风险体系、MVP 边界
└── Admin (/admin/agents) — Mock 只读管理页
```

## 设计原则
1. **浏览优先**：目录是核心交互，筛选而非搜索
2. **渐进披露**：列表页看概览，详情页看完整信息
3. **合规透明**：金融/医疗/法律行业显式标注合规提示
4. **MVP 边界清晰**：明确标注哪些功能不在当前版本

## 视觉风格
- 专业、克制、企业风格
- 品牌色：Indigo 系
- 卡片式布局，信息密度适中
- 风险等级用颜色编码（绿/蓝/黄/红/紫）
