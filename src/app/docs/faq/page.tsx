import Link from 'next/link';

const faqs = [
  {
    q: '什么是 AgentHR？',
    a: 'AgentHR 是一个 AI 数字员工人才库平台。开发者可以上传标准化的 Agent Package，用户可浏览、筛选、下载或通过 API 调用 AI Agent。AgentHR 提供了完整的 Agent 目录、风险评级和评价体系。',
  },
  {
    q: 'AgentHR 与 GPTs 市场有什么区别？',
    a: 'AgentHR 是一个开源生态驱动的 Agent 目录，强调标准化打包格式（Agent Package V0.2）、风险等级体系（R0-R4）和本地安全运行。与 GPTs 不同，AgentHR 的 Agent 可以在任何支持 MCP 或 API 的环境中运行，不绑定特定平台。',
  },
  {
    q: 'Agent Package 是什么？',
    a: 'Agent Package 是 AgentHR 定义的标准化 Agent 打包格式。它包含 agent.yaml 清单、README、system_prompt.md 等文件，确保 Agent 具有统一的结构、可校验的元数据和安全边界。',
  },
  {
    q: '上传 Agent 需要哪些文件？',
    a: '必需文件包括：agent.yaml、README.md、system_prompt.md、risk_card.md。可选文件包括：workflow.md、install.md、license.md、examples/、evals/、knowledge/。',
  },
  {
    q: '上传流程是怎样的？',
    a: '流程为：本地准备 Agent 包 -> 上传到平台 -> 自动静态验证 -> 人工审核 -> 批准 -> 发布到市场。完整的 7 步流程请参考上传指南。',
  },
  {
    q: '审核需要多长时间？',
    a: '自动验证通常几分钟内完成。人工审核阶段一般需要 1-3 个工作日，具体取决于审核队列长度和 Agent 的复杂度。',
  },
  {
    q: 'Agent 的可见性如何控制？',
    a: '发布后 Agent 默认对全网可见。未来版本将支持私有 Agent（仅限特定组织可见）和内部 Agent（仅供自己使用）的可见性设置。',
  },
  {
    q: '评价系统如何运作？',
    a: '用户可以对下载或调用过的 Agent 进行评分和文字评价。评价维度包括准确性、可用性、文档质量、性能、安全性等。评分将影响 Agent 在目录中的排名。',
  },
  {
    q: 'API 调用如何收费？',
    a: '当前为演示阶段，API 调用免费。正式上线后，定价模型将由 Agent 作者自行设定（支持按调用次数、按 token 或固定订阅），平台将抽取一定比例的服务费。',
  },
  {
    q: '如何获取 API 密钥？',
    a: '在控制台的 API 密钥管理页面可以创建和管理密钥。当前为演示阶段，所有密钥均为 mock 密钥，仅返回模拟数据。',
  },
  {
    q: '支持 Claude Code / MCP 集成吗？',
    a: '是的。Agent 的 agent.yaml 中声明 tools 字段（如 claude-code），即可在支持 MCP 协议的环境中使用。AgentHR 正在标准化 MCP 集成接口。',
  },
  {
    q: '什么是风险等级 R0-R4？',
    a: 'R0（只读）：纯信息处理，无副作用。R1（低风险）：可执行有限操作。R2（中等风险）：可执行文件操作。R3（高风险）：可执行网络请求。R4（最高风险）：可执行代码或系统级操作。每个等级对应不同的权限和行为约束。',
  },
  {
    q: '如何判断我的 Agent 属于哪个风险等级？',
    a: '参考 risk_levels 文档中的评估矩阵。一般来说，仅处理文本的 Agent 为 R0-R1，涉及文件读写的为 R2，涉及网络请求的为 R3，涉及代码执行的为 R4。如有疑问，可在上传时提交给审核团队评估。',
  },
  {
    q: 'AgentHR 支持企业级部署吗？',
    a: '当前版本面向个人开发者和中小团队。企业级部署（私有实例、SSO、审计日志等）计划在 V1.0 后推出。如需企业合作，请联系我们。',
  },
  {
    q: 'Agent 包有大小限制吗？',
    a: '单个 Agent 包最大 50MB。超过此限制的 Agent 建议通过外部资源引用（如 HuggingFace、GitHub）并在 agent.yaml 中注明。',
  },
  {
    q: '可以上传非中文的 Agent 吗？',
    a: '可以。AgentHR 平台界面支持中英文，Agent 的内容语言不受限制。我们鼓励多语言 Agent 以服务更广泛的用户群体。',
  },
  {
    q: '我的 Agent 被拒绝了怎么办？',
    a: '拒绝原因会在审核结果中详细说明。常见原因包括：缺少必填文件、agent.yaml 格式错误、风险等级声明不匹配、包含禁止内容。根据反馈修改后可重新提交。',
  },
  {
    q: '如何更新已发布的 Agent？',
    a: '在控制台中重新上传新版本的 Agent 包。版本号必须递增（遵循 semver）。更新后会重新进入审核队列，审核通过后自动替换市场中的版本。',
  },
  {
    q: 'AgentHR 与其他平台的关系？',
    a: 'AgentHR 不替代 GPTs、Claude Code、Cline 等平台，而是作为它们的 Agent 供应层。Agent 可以同时在多个平台运行，AgentHR 提供统一的目录、评价和信任体系。',
  },
  {
    q: '数据和隐私如何保护？',
    a: 'AgentHR 承诺不收集 Agent 的运行数据。上传的 Agent 包仅用于静态验证和目录展示。用户调用 Agent 时的输入数据不经过 AgentHR 服务器（API 调用模式除外）。',
  },
];

export default function FaqPage() {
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
          <span className="section-eyebrow">FAQ</span>
          <h1 className="section-title">常见问题</h1>
          <p className="section-subtitle">
            关于 AgentHR 平台的常见问题解答。未找到答案？请查看文档中心或联系支持。
          </p>
        </div>
      </section>

      {/* FAQ Items */}
      <section className="reveal-section">
        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="card-outer card-reveal group open:border-indigo-500/20 transition-colors"
              style={{ animationDelay: `${i * 0.03}s` }}
            >
              <summary className="card-inner cursor-pointer list-none">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-white font-medium text-sm leading-relaxed group-open:text-indigo-300 transition-colors">
                    {faq.q}
                  </span>
                  <svg
                    className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5 group-open:rotate-180 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </div>
                <div className="mt-3 text-sm text-slate-300 leading-relaxed hidden group-open:block">
                  {faq.a}
                </div>
              </summary>
            </details>
          ))}
        </div>
      </section>

      {/* Bottom Nav */}
      <section className="reveal-section">
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
          <Link href="/help" className="hover:text-white transition-colors">帮助中心</Link>
          <span className="text-white/[0.06]">/</span>
          <Link href="/docs" className="hover:text-white transition-colors">文档中心</Link>
          <span className="text-white/[0.06]">/</span>
          <Link href="/docs/ai-agent-instructions" className="hover:text-white transition-colors">AI 助手指令</Link>
        </div>
      </section>

    </div>
  );
}
