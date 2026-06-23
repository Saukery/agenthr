import Link from 'next/link';

export default async function DemoPage() {

  const ROUTES = [
    { href: '/', label: 'Homepage', desc: 'Hero + stats + runtime section' },
    { href: '/agents?status=ready', label: '可用智能体', desc: '可交付的 Agent Package，已整合到统一市场。' },
    { href: '/agents', label: '智能体市场', desc: 'All agents, filters by status/category/role/industry/tool/risk' },
    { href: '/submit/upload', label: 'Upload Package', desc: 'Local upload simulation' },
    { href: '/pricing', label: '定价', desc: 'Mock pricing tiers' },
    { href: '/checkout/senior-code-reviewer', label: 'Checkout', desc: 'Mock purchase flow' },
    { href: '/dashboard/downloads', label: 'Downloads', desc: 'Authorized download grants' },
    { href: '/developers', label: '开发者平台', desc: 'Runtime API, SDK examples' },
    { href: '/admin/submissions', label: 'Review Queue', desc: 'Admin submission review' },
    { href: '/admin/payments', label: 'Payment Admin', desc: 'Mock payment panel' },
    { href: '/api/health', label: 'Health Check', desc: 'GET /api/health' },
  ];

  return (
    <div className="space-y-10 reveal-section">
      <div>
        <span className="section-eyebrow">V0.7 Demo</span>
        <h1 className="section-title">Demo Walkthrough / 演示导览</h1>
        <p className="section-subtitle">Suggested demo route for seed user trials and stakeholder presentations.</p>
      </div>

      {/* Internal tool banner */}
      <div className="card-outer border-amber-700/30">
        <div className="card-inner border-l-2 border-amber-500/20 p-5">
          <div className="flex items-start gap-3">
            <span className="text-xl flex-shrink-0">&#x1f6a7;</span>
            <div>
              <p className="text-sm font-semibold text-amber-300">
                Internal Demo Tool — Not a Product Feature
              </p>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                This is a guided walkthrough for internal demos, Boss review, and seed user presentations.
                It is not a product feature. All payments, runtime, and downloads are mock/demo mode.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="card-outer border-amber-700/30">
        <div className="card-inner border-l-2 border-amber-500/20 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          {[
            { label: 'Demo Mode', value: 'Active' },
            { label: 'Payment', value: '仅演示模式' },
            { label: 'LLM Runtime', value: '仅演示模式' },
            { label: 'Delivery', value: 'Local Only' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-xs text-slate-400">{s.label}</div>
              <div className="text-sm font-semibold text-amber-300 mt-0.5">{s.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-2">
        {ROUTES.map((r, i) => (
          <Link key={r.href} href={r.href} target={r.href.startsWith('/api') ? '_blank' : undefined}
            className="card-hover">
            <div className="card-inner flex items-center justify-between py-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 w-5 text-right">{i + 1}</span>
                  <span className="text-sm font-semibold text-white">{r.label}</span>
                  <code className="text-xs text-slate-500 bg-white/[0.03] px-1.5 py-0.5 rounded">{r.href}</code>
                </div>
                <p className="text-xs text-slate-400 mt-0.5 ml-7">{r.desc}</p>
              </div>
              <span className="text-slate-500 text-xs">&rarr;</span>
            </div>
          </Link>
        ))}
      </div>

      <div className="card-outer">
        <div className="card-inner border-l-2 border-emerald-500/20">
          <h2 className="text-sm font-semibold text-emerald-300">可用智能体已就绪</h2>
          <p className="text-xs text-slate-400 mt-1">可交付的 Agent Package，已整合到统一市场。</p>
          <div className="mt-2">
            <Link href="/agents?status=ready" className="text-sm text-emerald-400 hover:text-emerald-300 underline">
              Browse Ready Agents &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
