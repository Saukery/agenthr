import Link from 'next/link';

interface DocCategory {
  title: string;
  desc: string;
  links: { label: string; href: string }[];
}

const categories: DocCategory[] = [
  {
    title: '入门',
    desc: '了解 AgentHR 平台的基本概念和使用方法。',
    links: [
      { label: '什么是 AgentHR？', href: '/docs/what-is-agenthr' },
      { label: '快速开始', href: '/docs/quickstart' },
      { label: 'Agent Package 规范 V0.2', href: '/docs/package-spec' },
      { label: '平台术语表', href: '/docs/glossary' },
    ],
  },
  {
    title: '上传 Agent',
    desc: '学习如何准备、验证和发布您的 Agent 包。',
    links: [
      { label: '上传指南', href: '/submit/guide' },
      { label: 'agent.yaml 参考', href: '/docs/agent-yaml-ref' },
      { label: 'SKILL.md 编写规范', href: '/docs/skill-spec' },
      { label: '风险等级说明', href: '/docs/risk-levels' },
      { label: '审核标准', href: '/docs/review-criteria' },
    ],
  },
  {
    title: '开发者',
    desc: 'API 集成、MCP 支持和开发工具。',
    links: [
      { label: 'API 概览', href: '/developers' },
      { label: 'API 密钥管理', href: '/developers/api-keys' },
      { label: 'MCP 集成指南', href: '/docs/mcp-integration' },
      { label: 'CLI 工具', href: '/docs/cli-tools' },
      { label: 'Webhook 通知', href: '/docs/webhooks' },
    ],
  },
  {
    title: '信任与安全',
    desc: '了解 AgentHR 的安全策略和数据隐私保护。',
    links: [
      { label: '安全概览', href: '/docs/security-overview' },
      { label: '数据隐私', href: '/docs/data-privacy' },
      { label: '风险等级体系', href: '/docs/risk-level-system' },
      { label: '报告漏洞', href: '/docs/report-vulnerability' },
    ],
  },
  {
    title: 'FAQ',
    desc: '常见问题解答。',
    links: [
      { label: '查看全部 FAQ', href: '/docs/faq' },
      { label: 'AI 助手指令', href: '/docs/ai-agent-instructions' },
      { label: '帮助中心', href: '/help' },
    ],
  },
];

export default function DocsIndexPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Header */}
      <section className="reveal-section">
        <span className="section-eyebrow">Documentation</span>
        <h1 className="section-title">文档中心</h1>
        <p className="section-subtitle">
          了解 AgentHR 平台的完整功能、规范和最佳实践。
        </p>
      </section>

      {/* Categories */}
      <section className="reveal-section">
        <div className="grid md:grid-cols-2 gap-4 card-stagger">
          {categories.map((cat) => (
            <div key={cat.title} className="card-outer card-reveal">
              <div className="card-inner">
                <h2 className="text-white font-semibold text-base mb-1">{cat.title}</h2>
                <p className="text-sm text-slate-400 mb-4">{cat.desc}</p>
                <ul className="space-y-1.5">
                  {cat.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1.5"
                      >
                        <span className="text-indigo-500/60">&rarr;</span>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Nav */}
      <section className="reveal-section">
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
          <Link href="/help" className="hover:text-white transition-colors">帮助中心</Link>
          <span className="text-white/[0.06]">/</span>
          <Link href="/submit/guide" className="hover:text-white transition-colors">上传指南</Link>
          <span className="text-white/[0.06]">/</span>
          <Link href="/docs/faq" className="hover:text-white transition-colors">FAQ</Link>
        </div>
      </section>

    </div>
  );
}
