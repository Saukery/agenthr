# SEED_USER_TRIAL_PLAN — V0.5C Real Agent Packages

## 目标

在 V0.5C 阶段招募 20 名种子用户，对 3 个 Real Agent Package 进行真实场景测试。重点验证包的可用性、文档清晰度和实际效果。

## 分组策略

### Group A: 建筑工程 (8 人)
| 角色 | 人数 | 测试 Agent |
|------|------|-----------|
| 建筑项目经理 | 3 | Construction Claim Reviewer |
| 工程索赔专员 | 3 | Construction Claim Reviewer |
| 建筑法务顾问 | 2 | Construction Claim Reviewer, Contract Risk Summarizer |

### Group B: 代码与技术 (7 人)
| 角色 | 人数 | 测试 Agent |
|------|------|-----------|
| 资深开发者 / TL | 3 | Claude Code Workorder Reviewer |
| AI Agent 运营者 | 2 | Claude Code Workorder Reviewer |
| DevOps / 平台工程师 | 2 | Claude Code Workorder Reviewer |

### Group C: 合同与商务 (5 人)
| 角色 | 人数 | 测试 Agent |
|------|------|-----------|
| 公司法务 | 2 | Contract Risk Summarizer |
| 合规官 | 2 | Contract Risk Summarizer |
| 商务合同负责人 | 1 | Contract Risk Summarizer |

## 测试内容

### 必须测试项
1. **下载安装**: 从 AgentHR 下载包 → 按 `install.md` 部署 → 确认运行正常
2. **核心功能**: 输入至少 3 个真实场景案例 → 输出是否符合预期
3. **文档完整性**: `agent.yaml` 配置是否清晰、`README.md` 是否足够
4. **风险边界**: Agent 是否遵守 R1（只读）限制，是否尝试越权操作
5. **失败模式**: 不合规的输入如何处理 — 错误提示是否友好

### 可选测试项
- 不同平台/工具上的部署体验（Claude Code vs Cursor vs Dify）
- 大规模输入（长篇文档、复杂索赔文件）的性能
- 多语言输入支持（中英文混合）

## 反馈收集

### 结构化反馈表

```
Agent: [slug]
测试者: [name]
场景: [description]

1. 安装过程是否顺利? (1-5)
2. 文档清晰度评分 (1-5)
3. 输出质量评分 (1-5)
4. 是否发现 bug? [Y/N] 如 Y，请描述
5. 你觉得这个 Agent 在实际工作中的价值? (1-5)
6. 你会向同事推荐吗? [Y/N]
7. 你最希望改进的一点:
8. 其他反馈:
```

### 反馈周期
- 第 1 周: 安装 + 基础功能测试
- 第 2 周: 真实场景深入测试
- 第 3 周: 反馈汇总 + 改进迭代

## 成功指标

| 指标 | 目标 | 衡量方式 |
|------|------|---------|
| 安装成功率 | > 90% | 种子用户中成功完成安装的比例 |
| 功能可用性 | > 85% | 核心功能在真实场景下可用的比例 |
| 文档清晰度 | > 4.0/5 | 结构化反馈表 Q2 平均值 |
| 输出质量 | > 3.8/5 | 结构化反馈表 Q3 平均值 |
| NPS | > 30 | "会向同事推荐"的比例 - "不会推荐"的比例 |
| Bug 率 | < 3 个/Agent | 每个 Agent 报告的严重 Bug 数量 |

## 约束（无夸大承诺）

1. **不声称 AI 替代人类判断**: 明确标注"辅助工具"，不替代专业判断
2. **不承诺法律/工程结论**: Construction Claim Reviewer 输出为"参考评估"，不是最终索赔结论
3. **不承诺 100% 准确率**: 在反馈和宣传中说明可能存在漏检和误检
4. **不承诺 SLA**: 种子阶段无服务等级承诺
5. **数据隐私**: 种子用户输入数据不会被用于模型训练或在 AgentHR 之外共享

## Recruitment

- 通过内部网络 +  合作伙伴渠道招募
- 每位种子用户获得 3 个月免费 API 额度（价值约 ¥300）
- 提供专属技术支持 Channel（飞书群）
