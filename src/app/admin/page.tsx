import Link from 'next/link';
import { prisma } from '@/lib/prisma';

const SECTIONS = [
  {
    title: '智能体管理', items: [
      { label: '智能体目录（只读）', href: '/admin/agents', desc: '查看和搜索全部智能体' },
      { label: 'Submission Review Queue', href: '/admin/submissions', desc: '审核待处理的提交' },
    ],
  },
  {
    title: '支付与订单', items: [
      { label: 'Payment Admin Panel', href: '/admin/payments', desc: 'Mock 支付交易和事件' },
      { label: 'User Purchases', href: '/dashboard/purchases', desc: 'Mock 订单历史' },
    ],
  },
  {
    title: '交付管理', items: [
      { label: 'Download Grants', href: '/dashboard/downloads', desc: '授权下载管理' },
    ],
  },
  {
    title: '开发者平台', items: [
      { label: 'API Usage & Billing', href: '/developers/usage', desc: 'Mock API 用量和余额' },
      { label: 'API Keys', href: '/developers/api-keys', desc: 'Mock API 密钥管理' },
    ],
  },
  {
    title: '系统', items: [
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
        <p className="section-subtitle">仅演示模式管理面板。无真实用户认证、无真实支付、无真实管理操作。</p>
      </div>

      <div className="card-outer border-amber-700/30">
        <div className="card-inner border-l-2 border-amber-500/20">
          <h2 className="text-base font-semibold text-amber-300">内部管理后台（仅演示）</h2>
          <p className="text-sm text-amber-400/80 mt-1">此管理后台仅使用 mock 数据。无真实用户认证、无真实支付处理、无真实管理操作。所有数据为种子数据，仅供演示。</p>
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
