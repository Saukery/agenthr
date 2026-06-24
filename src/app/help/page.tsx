import Link from 'next/link';

const helpLinks = [
  {
    title: '常见问题 / FAQ',
    href: '/docs/faq',
    desc: '查看平台常见问题解答，涵盖 Agent 上传、市场浏览、API 调用等方面。',
  },
  {
    title: 'AI 助手指令',
    href: '/docs/ai-agent-instructions',
    desc: '复制预设指令给您的 AI 助手，快速创建符合规范的 Agent Package。',
  },
  {
    title: '上传指南',
    href: '/submit/guide',
    desc: '了解从准备到发布的完整 7 步上传流程。',
  },
  {
    title: '文档中心',
    href: '/docs',
    desc: '浏览完整的平台文档，包括规范、API、安全等专题。',
  },
  {
    title: '开发者平台',
    href: '/developers',
    desc: 'API 概览、密钥管理和 SDK 文档。',
  },
  {
    title: 'Agent 市场',
    href: '/agents',
    desc: '浏览和发现可用的 AI 数字员工。',
  },
];

export default function HelpPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">

      {/* Header */}
      <section className="reveal-section">
        <span className="section-eyebrow">Support</span>
        <h1 className="section-title">帮助中心 / Help Center</h1>
        <p className="section-subtitle">
          欢迎来到 AgentHR 帮助中心。选择以下链接获取帮助。
        </p>
      </section>

      {/* Redirect Notice */}
      <section className="reveal-section">
        <div className="card-outer border-indigo-500/20">
          <div className="card-inner">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
              </svg>
              <div>
                <p className="text-sm text-slate-300">
                  帮助中心内容已整合到文档中心。以下页面提供直接跳转：
                </p>
                <ul className="mt-2 space-y-1">
                  <li className="text-xs text-slate-400">文档中心 &mdash; <Link href="/docs" className="text-indigo-400 hover:text-indigo-300 transition-colors">/docs</Link></li>
                  <li className="text-xs text-slate-400">FAQ &mdash; <Link href="/docs/faq" className="text-indigo-400 hover:text-indigo-300 transition-colors">/docs/faq</Link></li>
                  <li className="text-xs text-slate-400">AI 助手指令 &mdash; <Link href="/docs/ai-agent-instructions" className="text-indigo-400 hover:text-indigo-300 transition-colors">/docs/ai-agent-instructions</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Help Links Grid */}
      <section className="reveal-section">
        <div className="grid md:grid-cols-2 gap-3 card-stagger">
          {helpLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <div className="card-outer card-reveal card-hover">
                <div className="card-inner">
                  <h3 className="text-white font-medium text-sm mb-1">{link.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{link.desc}</p>
                  <div className="mt-3 text-xs text-indigo-400">&rarr; 前往</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Direct Links */}
      <section className="reveal-section">
        <div className="card-outer">
          <div className="card-inner">
            <h2 className="text-white font-semibold text-sm mb-3">快捷链接 / Quick Links</h2>
            <div className="flex flex-wrap gap-2">
              <Link href="/docs" className="badge-surface hover:text-white transition-colors">文档中心</Link>
              <Link href="/docs/faq" className="badge-surface hover:text-white transition-colors">FAQ</Link>
              <Link href="/docs/ai-agent-instructions" className="badge-surface hover:text-white transition-colors">AI 助手指令</Link>
              <Link href="/submit/guide" className="badge-surface hover:text-white transition-colors">上传指南</Link>
              <Link href="/developers" className="badge-surface hover:text-white transition-colors">开发者平台</Link>
              <Link href="/agents" className="badge-surface hover:text-white transition-colors">Agent 市场</Link>
              <Link href="/auth/sign-in" className="badge-surface hover:text-white transition-colors">登录</Link>
              <Link href="/auth/register" className="badge-surface hover:text-white transition-colors">注册</Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
