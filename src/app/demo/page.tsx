import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export default async function DemoPage() {
  const agentCount = await prisma.agent.count();
  const realAgents = await prisma.agent.count({ where: { isRealPackageAvailable: true } });

  const ROUTES = [
    { href: '/', label: 'Homepage', desc: 'Hero + stats + runtime section' },
    { href: '/real-agents', label: 'Real Agent Packages', desc: `${realAgents} deliverable packages` },
    { href: '/agents', label: 'Agent Directory', desc: `${agentCount} agents, filters by role/industry/tool/risk` },
    { href: '/submit/upload', label: 'Upload Package', desc: 'Local upload simulation' },
    { href: '/pricing', label: 'Pricing', desc: 'Mock pricing tiers' },
    { href: '/checkout/senior-code-reviewer', label: 'Checkout', desc: 'Mock purchase flow' },
    { href: '/dashboard/downloads', label: 'Downloads', desc: 'Authorized download grants' },
    { href: '/developers', label: 'Developer Platform', desc: 'Runtime API, SDK examples' },
    { href: '/admin/submissions', label: 'Review Queue', desc: 'Admin submission review' },
    { href: '/admin/payments', label: 'Payment Admin', desc: 'Mock payment panel' },
    { href: '/api/health', label: 'Health Check', desc: 'GET /api/health' },
  ];

  return (
    <div className="space-y-10 reveal-section">
      <div>
        <span className="section-eyebrow">V0.7 Demo</span>
        <h1 className="section-title">AgentHR Demo Walkthrough</h1>
        <p className="section-subtitle">Suggested demo route for seed user trials and stakeholder presentations.</p>
      </div>

      <div className="card-outer border-amber-700/30">
        <div className="card-inner border-l-2 border-amber-500/20 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          {[
            { label: 'Demo Mode', value: 'Active' },
            { label: 'Payment', value: 'Mock Only' },
            { label: 'LLM Runtime', value: 'Mock Only' },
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
          <h2 className="text-sm font-semibold text-emerald-300">Real Agent Packages Available</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {['claude-code-workorder-reviewer', 'construction-claim-reviewer', 'contract-risk-summarizer'].map((p) => (
              <Link key={p} href="/real-agents" className="text-xs text-emerald-400 hover:text-emerald-300 underline">{p}</Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
