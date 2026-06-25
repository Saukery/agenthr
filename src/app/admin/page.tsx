import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { AdminDemoWarning } from '@/components/admin-demo-warning';

const SECTIONS = [
  {
    title: '智能体管理', items: [
      { label: '智能体目录（只读）', href: '/admin/agents', desc: '查看和搜索全部智能体' },
      { label: '提交审核队列', href: '/admin/submissions', desc: '审核待处理的提交' },
    ],
  },
  {
    title: '支付与订单', items: [
      { label: '支付管理面板', href: '/admin/payments', desc: 'Mock 支付交易和事件' },
      { label: '用户购买记录', href: '/dashboard/purchases', desc: 'Mock 订单历史' },
    ],
  },
  {
    title: '交付管理', items: [
      { label: '下载授权', href: '/dashboard/downloads', desc: '授权下载管理' },
    ],
  },
  {
    title: '开发者平台', items: [
      { label: 'API 用量与计费', href: '/developers/usage', desc: 'Mock API 用量和余额' },
      { label: 'API Keys', href: '/developers/api-keys', desc: 'Mock API 密钥管理' },
    ],
  },
  {
    title: '系统', items: [
      { label: '健康检查', href: '/api/health', desc: 'GET /api/health — service status', external: true },
      { label: '就绪检查', href: '/api/v1/readiness', desc: 'GET /api/v1/readiness — deployment readiness', external: true },
      { label: '演示导览', href: '/demo', desc: 'Guided demo route for presentations' },
    ],
  },
];

export default async function AdminPage() {
  const adminAccess = process.env.AGENTHR_DEMO_ADMIN_ENABLED === 'true' ? { role: 'ADMIN', isDemo: true } : null;
  if (!adminAccess) {
    return (
      <div className="max-w-2xl mx-auto pt-20 text-center">
        <h1 className="text-2xl font-bold text-white">Admin Protected</h1>
        <p className="text-slate-400 mt-4">管理后台在 pre-cloud 模式下需要设置 AGENTHR_DEMO_ADMIN_ENABLED=true<br/>或使用 ADMIN 角色账号登录。</p>
        <a href="/auth/sign-in" className="btn-primary mt-6 inline-block">Sign In</a>
      </div>
    );
  }
  const [
    agentCount, realCount, submissionCount, purchaseCount, runCount,
    pendingCount, approvedCount, rejectedCount, blockedCount,
  ] = await Promise.all([
    prisma.agent.count(),
    prisma.agent.count({ where: { isRealPackageAvailable: true } }),
    prisma.agentSubmission.count(),
    prisma.purchase.count(),
    prisma.agentRun.count(),
    prisma.agentSubmission.count({ where: { status: 'NEEDS_REVIEW' } }),
    prisma.agentSubmission.count({ where: { status: 'APPROVED' } }),
    prisma.agentSubmission.count({ where: { status: 'REJECTED' } }),
    prisma.agentSubmission.count({ where: { riskLevel: { in: ['R3', 'R4'] } } }),
  ]);

  return (
    <div className="space-y-10 reveal-section">
      <div>
        <span className="section-eyebrow">管理后台</span>
        <h1 className="section-title">AgentHR 管理后台</h1>
        <p className="section-subtitle">仅演示模式管理面板。无真实用户认证、无真实支付、无真实管理操作。</p>
      </div>

      <div className="card-outer border-amber-700/30">
        <div className="card-inner border-l-2 border-amber-500/20">
          <h2 className="text-base font-semibold text-amber-300">内部管理后台（仅演示）</h2>
          <p className="text-sm text-amber-400/80 mt-1">此管理后台仅使用 mock 数据。无真实用户认证、无真实支付处理、无真实管理操作。所有数据为种子数据，仅供演示。</p>
        </div>
      </div>

      <AdminDemoWarning />

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: '智能体', value: agentCount },
          { label: '真实包', value: realCount },
          { label: '提交', value: submissionCount },
          { label: '订单', value: purchaseCount },
          { label: 'API 调用', value: runCount },
        ].map((s) => (
          <div key={s.label} className="card-outer">
            <div className="card-inner text-center py-4">
              <div className="text-xl font-bold text-white">{s.value}</div>
              <div className="text-[13px] text-slate-400 mt-1">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Submission Stats Breakdown */}
      <div className="card-outer border-indigo-700/30">
        <div className="card-inner">
          <h2 className="text-sm font-semibold text-slate-200 tracking-wide mb-4">提交审核状态 / Submission Stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: '待审核', value: pendingCount, color: 'text-indigo-300' },
              { label: '已批准', value: approvedCount, color: 'text-emerald-300' },
              { label: '已驳回', value: rejectedCount, color: 'text-red-300' },
              { label: 'R3/R4 已屏蔽', value: blockedCount, color: 'text-purple-300' },
            ].map((s) => (
              <div key={s.label} className="bg-white/[0.04] rounded-lg border border-white/[0.06] text-center py-3">
                <div className={`text-lg font-bold ${s.color}`}>{s.value}</div>
                <div className="text-[13px] text-slate-400 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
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
