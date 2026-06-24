import Link from 'next/link';

export default function AiAgentInstructionsPage() {
  const instructionContent = `你是用户的本地 AI 助手。请阅读以下 AgentHR 上传规范，帮助用户创建符合标准的 Agent Package。

## Agent Package 结构

一个标准的 Agent Package 包含以下文件：

\`\`\`
my-agent/
  agent.yaml          # 必填 — 机器可读清单
  README.md           # 必填 — 人类可读说明
  system_prompt.md    # 必填 — 核心行为定义
  risk_card.md        # 必填 — 风险评估卡
  workflow.md         # 可选 — 标准工作流
  install.md          # 可选 — 安装说明
  license.md          # 可选 — 许可证
  examples/           # 可选 — 输入/输出样例
  evals/              # 可选 — 评估用例
  knowledge/          # 可选 — 领域知识
\`\`\`

## agent.yaml 最小示例

\`\`\`yaml
name: "@agenthr/contract-risk-summarizer"
version: "0.1.0"
description: "合同风险摘要 Agent — 自动提取合同关键条款并评估风险等级"
author: "Your Name"
role: contract-risk
industry: legal
riskLevel: R2
tools:
  - claude-code
\`\`\`

## 上传前检查清单

- [ ] 目录结构完整，所有必需文件存在
- [ ] agent.yaml 格式合法，必填字段齐全
- [ ] name 以 @agenthr/ 开头，小写字母 + 连字符
- [ ] version 遵循 semver 规范
- [ ] role 和 industry 使用预定义 slug
- [ ] riskLevel 为 R0-R4 之一
- [ ] system_prompt.md 定义了 Agent 的核心行为
- [ ] risk_card.md 描述了潜在风险及缓解措施
- [ ] README.md 包含安装说明和使用示例
- [ ] 包大小不超过 50MB

## 本地验证命令

在包目录下运行：

\`\`\`bash
# 验证包结构
agenthr validate .

# 安装验证工具
npm install -g @agenthr/validator
\`\`\`

## API 调用示例

\`\`\`bash
curl -X POST https://api.agenthr.dev/v1/agents/@agenthr/contract-risk-summarizer/runs \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"input": {"contract_text": "..."}}'
\`\`\`

## 禁止项目

- 禁止包含可执行二进制文件（Node.js/Python 脚本除外）
- 禁止包含硬编码的 API 密钥或凭证
- 禁止包含恶意代码或后门
- 禁止包含违反法律法规的内容
- 禁止包含未经授权的数据集
- 禁止包含超过 50MB 的单个文件

---

将此规范复制给你的用户，帮助他们快速创建合规的 Agent Package。`;

  return (
    <div className="max-w-4xl mx-auto space-y-8">

      {/* Header */}
      <section className="reveal-section">
        <Link
          href="/docs"
          className="text-sm text-slate-400 hover:text-white mb-4 inline-block transition-colors"
        >
          &larr; 返回文档中心
        </Link>
        <div>
          <span className="section-eyebrow">AI Instructions</span>
          <h1 className="section-title">复制给你的 AI 助手</h1>
          <p className="section-subtitle">
            将以下规范复制粘贴给您的 AI 助手，让它帮您创建符合 AgentHR 标准的 Agent Package。
          </p>
        </div>
      </section>

      {/* Instruction Block */}
      <section className="reveal-section">
        <div className="card-outer border-indigo-500/20">
          <div className="card-inner p-0 overflow-hidden">
            {/* Copy bar */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.06] bg-white/[0.02]">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                </svg>
                <span className="text-xs text-slate-400 font-mono">AI 助手指令 / AI Assistant Instructions</span>
              </div>
              <span className="text-xs text-slate-500 select-none">点击复制 (模拟)</span>
            </div>
            {/* Code block */}
            <pre className="overflow-x-auto">
              <code className="block text-sm text-slate-300 leading-relaxed whitespace-pre-wrap px-5 py-6 font-mono">
                {instructionContent}
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* Hint */}
      <section className="reveal-section">
        <div className="card-outer border-amber-500/20">
          <div className="card-inner">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
              <div>
                <p className="text-sm text-slate-300">
                  提示：当前为模拟界面，「复制」功能尚未绑定 JavaScript。正式上线后将提供一键复制功能。
                </p>
                <p className="text-sm text-slate-400 mt-2">
                  您可以手动选择文本并复制（Cmd+C / Ctrl+C）。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Links */}
      <section className="reveal-section">
        <h2 className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-[0.05em]">相关文档</h2>
        <div className="flex flex-wrap gap-2">
          <Link href="/docs/package-spec" className="badge-surface hover:text-white transition-colors">Package Spec</Link>
          <Link href="/submit/guide" className="badge-surface hover:text-white transition-colors">上传指南</Link>
          <Link href="/docs/faq" className="badge-surface hover:text-white transition-colors">FAQ</Link>
          <Link href="/developers" className="badge-surface hover:text-white transition-colors">开发者平台</Link>
        </div>
      </section>

    </div>
  );
}
