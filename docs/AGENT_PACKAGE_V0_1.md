# Agent 封装规范 V0.1

## 概述
Agent Package 是 AgentHR 生态中 Agent 的标准化封装格式。一个 Agent Package 包含 Agent 的行为定义、接口规范、使用示例和测试用例。

## 包结构

```
my-agent/
├── package.json    # 元数据
├── SKILL.md        # 核心行为定义（提示词 + 工具声明）
├── README.md       # 人类可读文档
├── examples/       # 使用示例
│   ├── basic.md
│   └── advanced.md
├── tests/          # 测试用例
│   └── scenarios.md
└── assets/         # 可选静态资源
    └── logo.png
```

## package.json 字段

```json
{
  "name": "senior-code-reviewer",
  "version": "0.1.0",
  "description": "AI 驱动的深度代码审查 Agent",
  "author": "AgentHR",
  "role": "coding",
  "industry": "software-it",
  "riskLevel": "R1",
  "tools": ["claude-code"],
  "price": "Free",
  "highlights": ["安全漏洞检测", "性能分析", "架构评审"],
  "tags": ["code-review", "security", "performance"]
}
```

## SKILL.md 规范
SKILL.md 是 Agent 的核心行为定义文件，包含：
1. **Role** — Agent 角色定义
2. **Context** — 工作上下文和约束
3. **Tools** — 可用工具列表和调用条件
4. **Workflow** — 标准工作流程
5. **Constraints** — 安全边界和禁止行为

## 版本管理
- 遵循 Semantic Versioning (MAJOR.MINOR.PATCH)
- MAJOR：行为模式或安全等级的变更
- MINOR：新增工具或能力
- PATCH：提示词优化、Bug 修复

## 发布流程（后续版本）
1. 开发者按规范创建 Agent Package
2. 提交到 AgentHR 目录
3. 自动验证 package.json 格式
4. 人工审核风险等级
5. 发布到目录
