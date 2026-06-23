import Link from 'next/link';
import { prisma } from '@/lib/prisma';

const SECTIONS = [
  {
    title: 'Agent Management', items: [
      { label: 'Agent Directory (Read-only)', href: '/admin/agents', desc: 'View and search all 58 mock agents' },
      { label: 'Submission Review Queue', href: '/admin/submissions', desc: 'Review pending agent submissions' },
    ],
  },
  {
    title: 'Payment & Orders', items: [
      { label: 'Payment Admin Panel', href: '/admin/payments', desc: 'Mock payment transactions and events' },
      { label: 'User Purchases', href: '/dashboard/purchases', desc: 'Mock user order history' },
    ],
  },
  {
    title: 'Delivery', items: [
      { label: 'Download Grants', href: '/dashboard/downloads', desc: 'Authorized download management' },
    ],
  },
  {
    title: 'Developer Platform', items: [
      { label: 'API Usage & Billing', href: '/developers/usage', desc: 'Mock API usage and credit balance' },
      { label: 'API Keys', href: '/developers/api-keys', desc: 'Mock API key management' },
    ],
  },
  {
    title: 'System', items: [
      { label: 'Health Check', href: '/api/health', desc: 'GET /api/health — service status', external: true },
      { label: 'Readiness Check', href: '/api/v1/readiness', desc: 'GET /api/v1/readiness — deployment readiness', external: true },
      { label: 'Demo Walkthrough', href: '/demo', desc: 'Guided demo route for presentations' },
    ],
  },
];

export default async function AdminPage() {
  const [agentCount, realCount, submissionCount, purchaseCount, runCount] = await Promise.all([
    prisma.agent.count(),
    prisma.agent.count({ where: { isRealPackageAvailable: true } }),
    prisma.agentSubmission.count(),
    prisma.purchase.count(),
    prisma.agentRun.count(),
  ]);

  return (
    <div className="space-y-10 reveal-section">
      <div>
        <span className="section-eyebrow">Admin Console</span>
        <h1 className="section-title">AgentHR Admin</h1>
        <p className="section-subtitle">Mock-only management dashboard. No real authentication, payments, or user data.</p>
      </div>

      <div className="card-outer border-amber-700/30">
        <div className="card-inner border-l-2 border-amber-500/20">
          <h2 className="text-base font-semibold text-amber-300">Admin Mock Only</h2>
          <p className="text-sm text-amber-400/80 mt-1">This admin console uses mock data only. There is no real user authentication, no real payment processing, and no real administrative actions. All data is seeded for demonstration.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: 'Agents', value: agentCount },
          { label: 'Real Packages', value: realCount },
          { label: 'Submissions', value: submissionCount },
          { label: 'Purchases', value: purchaseCount },
          { label: 'API Runs', value: runCount },
        ].map((s) => (
          <div key={s.label} className="card-outer">
            <div className="card-inner text-center py-4">
              <div className="text-xl font-bold text-white">{s.value}</div>
              <div className="text-[13px] text-slate-400 mt-1">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-8">
        {SECTIONS.map((section) => (
          <div key={section.title}>
            <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-[0.05em] mb-3">{section.title}</h2>
            <div className="grid gap-2 md:grid-cols-2">
              {section.items.map((item) => (
                <Link key={item.href} href={item.href} target={item.external ? '_blank' : undefined} className="card-hover">
                  <div className="card-inner flex items-center justify-between py-3">
                    <div>
                      <span className="text-sm font-semibold text-white">{item.label}</span>
                      <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                    </div>
                    <span className="text-slate-500 text-xs">&rarr;</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
