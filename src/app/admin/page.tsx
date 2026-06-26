import Link from 'next/link';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { AdminDemoWarning } from '@/components/admin-demo-warning';
import { t, type Lang } from '@/lib/i18n';

export default async function AdminPage() {
  const lang = (cookies().get('lang')?.value as Lang) || 'zh';
  const SECTIONS = [
    {
      title: t('admin.agentMgmt', lang), items: [
        { label: t('admin.agentDir', lang), href: '/admin/agents', desc: t('admin.agentDirDesc', lang) },
        { label: t('admin.submissionReview', lang), href: '/admin/submissions', desc: t('admin.submissionReviewDesc', lang) },
      ],
    },
    {
      title: t('admin.paymentOrders', lang), items: [
        { label: t('admin.paymentPanel', lang), href: '/admin/payments', desc: t('admin.paymentPanelDesc', lang) },
        { label: t('admin.userPurchases', lang), href: '/dashboard/purchases', desc: t('admin.userPurchasesDesc', lang) },
      ],
    },
    {
      title: t('admin.delivery', lang), items: [
        { label: t('admin.downloadGrants', lang), href: '/dashboard/downloads', desc: t('admin.downloadGrantsDesc', lang) },
      ],
    },
    {
      title: t('admin.devPlatform', lang), items: [
        { label: t('admin.apiUsage', lang), href: '/developers/usage', desc: t('admin.apiUsageDesc', lang) },
        { label: t('admin.apiKeys', lang), href: '/developers/api-keys', desc: t('admin.apiKeysDesc', lang) },
      ],
    },
    {
      title: t('admin.system', lang), items: [
        { label: t('admin.healthCheck', lang), href: '/api/health', desc: t('admin.healthCheckDesc', lang), external: true },
        { label: t('admin.readiness', lang), href: '/api/v1/readiness', desc: t('admin.readinessDesc', lang), external: true },
        { label: t('admin.demoWalk', lang), href: '/demo', desc: t('admin.demoWalkDesc', lang) },
      ],
    },
  ];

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
        <span className="section-eyebrow">{t('admin.eyebrow', lang)}</span>
        <h1 className="section-title">{t('admin.title', lang)}</h1>
        <p className="section-subtitle">{t('admin.subtitle', lang)}</p>
      </div>

      <div className="card-outer border-amber-700/30">
        <div className="card-inner border-l-2 border-amber-500/20">
          <h2 className="text-base font-semibold text-amber-300">{t('admin.mockBanner', lang)}</h2>
          <p className="text-sm text-amber-400/80 mt-1">{t('admin.mockDesc', lang)}</p>
        </div>
      </div>

      <AdminDemoWarning />

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: t('admin.agents', lang), value: agentCount },
          { label: t('admin.realPackages', lang), value: realCount },
          { label: t('admin.submissions', lang), value: submissionCount },
          { label: t('admin.purchases', lang), value: purchaseCount },
          { label: t('admin.apiRuns', lang), value: runCount },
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
          <h2 className="text-sm font-semibold text-slate-200 tracking-wide mb-4">{t('admin.submissionStats', lang)}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: t('admin.pending', lang), value: pendingCount, color: 'text-indigo-300' },
              { label: t('admin.approved', lang), value: approvedCount, color: 'text-emerald-300' },
              { label: t('admin.rejected', lang), value: rejectedCount, color: 'text-red-300' },
              { label: t('admin.blockedR3R4', lang), value: blockedCount, color: 'text-purple-300' },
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
