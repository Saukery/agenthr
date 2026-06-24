import Link from 'next/link';

export default function AccountPage() {
  const stats = [
    { label: '我的 Agent 数', value: '3', icon: '🤖' },
    { label: '我的上传数', value: '5', icon: '📦' },
    { label: '我的订单', value: '12', icon: '📋' },
    { label: '我的下载', value: '28', icon: '⬇️' },
  ];

  const quickLinks = [
    { label: '我的评价', href: '/account/reviews', desc: '查看和管理您的评价记录' },
    { label: '我的上传', href: '/submit', desc: '管理您上传的 Agent 包' },
    { label: 'API Keys', href: '/developers/api-keys', desc: '管理您的 API 密钥' },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Header */}
      <section className="reveal-section">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <span className="section-eyebrow">Mock 账户</span>
            <h1 className="section-title">我的控制台 / My Dashboard</h1>
            <p className="section-subtitle">Demo User (demo@agenthr.dev)</p>
          </div>
          <Link href="/auth/sign-in" className="btn-ghost text-xs">
            切换账户
          </Link>
        </div>
      </section>

      {/* Mock Banner */}
      <section className="reveal-section">
        <div className="card-outer border-amber-500/20">
          <div className="card-inner">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
              <p className="text-sm text-slate-300">
                <strong className="text-amber-300">Mock 演示账户</strong> &mdash; 当前所有数据均为模拟数据，仅供功能演示。正式上线后将连接真实数据源。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="reveal-section">
        <h2 className="text-lg font-semibold text-white mb-4">概览 / Overview</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 card-stagger">
          {stats.map((s) => (
            <div key={s.label} className="card-outer card-reveal">
              <div className="card-inner text-center py-6">
                <div className="text-3xl mb-2">{s.icon}</div>
                <div className="text-2xl font-bold text-white tracking-[-0.02em]">{s.value}</div>
                <div className="text-[13px] text-slate-400 mt-1">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Links */}
      <section className="reveal-section">
        <h2 className="text-lg font-semibold text-white mb-4">快捷入口 / Quick Links</h2>
        <div className="grid md:grid-cols-3 gap-3 card-stagger">
          {quickLinks.map((link) => (
            <Link key={link.label} href={link.href}>
              <div className="card-outer card-reveal card-hover">
                <div className="card-inner">
                  <h3 className="text-white font-medium text-sm mb-1">{link.label}</h3>
                  <p className="text-xs text-slate-400">{link.desc}</p>
                  <div className="mt-3 text-xs text-indigo-400">&rarr; 前往</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer Nav */}
      <section className="reveal-section">
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
          <Link href="/agents" className="hover:text-white transition-colors">浏览市场</Link>
          <span className="text-white/[0.06]">/</span>
          <Link href="/developers/api-keys" className="hover:text-white transition-colors">API Keys</Link>
          <span className="text-white/[0.06]">/</span>
          <Link href="/auth/sign-in" className="hover:text-white transition-colors">登录</Link>
        </div>
      </section>

    </div>
  );
}
