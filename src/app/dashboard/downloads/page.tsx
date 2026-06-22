import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Downloads — AgentHR',
  description: 'View your mock download grants.',
};

const statusStyles: Record<string, string> = {
  ACTIVE: 'bg-emerald-500/[0.10] text-emerald-300 border border-emerald-500/[0.14]',
  EXPIRED: 'bg-amber-500/[0.10] text-amber-300 border border-amber-500/[0.14]',
  REVOKED: 'bg-red-500/[0.10] text-red-300 border border-red-500/[0.14]',
};

const statusLabels: Record<string, string> = {
  ACTIVE: 'Active',
  EXPIRED: 'Expired',
  REVOKED: 'Revoked',
};

export default async function DownloadsPage() {
  const user = await prisma.mockUser.findFirst({
    orderBy: { createdAt: 'asc' },
  });

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto reveal-section">
        <h1 className="section-title">My Downloads</h1>
        <p className="section-subtitle">No mock user found. Seed the database first.</p>
      </div>
    );
  }

  const grants = await prisma.downloadGrant.findMany({
    where: { userId: user.id },
    include: {
      agent: {
        select: { name: true, slug: true },
      },
      purchase: {
        select: { orderNo: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <section className="reveal-section">
        <span className="section-eyebrow">Dashboard</span>
        <h1 className="section-title">My Downloads</h1>
        <p className="section-subtitle">
          View your download grants. All data is mock &mdash; no real file download.
        </p>
        <div className="flex items-center gap-3 mt-4">
          <Link href="/dashboard/purchases" className="btn-ghost text-sm">
            My Purchases
          </Link>
          <Link href="/pricing" className="btn-ghost text-sm">
            Pricing
          </Link>
        </div>
      </section>

      {grants.length === 0 ? (
        <section className="reveal-section">
          <div className="card-outer">
            <div className="card-inner text-center py-12">
              <div className="w-14 h-14 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
              </div>
              <h2 className="text-base font-semibold text-slate-200">No download grants yet</h2>
              <p className="text-sm text-slate-300 mt-1">
                Complete a mock purchase to receive a download grant.
              </p>
              <Link href="/pricing" className="btn-primary text-sm mt-4 inline-flex">
                View Pricing
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <section className="reveal-section">
          <div className="space-y-3">
            {grants.map((grant) => {
              const isExpired = grant.expiresAt && new Date(grant.expiresAt) < new Date();
              const displayStatus = isExpired && grant.status === 'ACTIVE' ? 'EXPIRED' : grant.status;
              const statusStyle = statusStyles[displayStatus] || statusStyles.ACTIVE;
              const isDownloadable = displayStatus === 'ACTIVE';

              return (
                <div key={grant.id} className="card-outer card-reveal">
                  <div className="card-inner">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-semibold text-white">
                          {grant.agent.name}
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5 font-mono break-all">
                          {grant.packagePath}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${statusStyle}`}>
                            {statusLabels[displayStatus] || displayStatus}
                          </span>
                          {grant.expiresAt && (
                            <span className="text-[11px] text-slate-400">
                              Expires: {grant.expiresAt.toLocaleDateString('zh-CN')}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex-shrink-0 relative group">
                        <button
                          type="button"
                          disabled
                          className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                            isDownloadable
                              ? 'bg-white/[0.06] text-slate-400 border border-white/[0.08] cursor-not-allowed'
                              : 'bg-white/[0.03] text-slate-500 border border-white/[0.04] cursor-not-allowed'
                          }`}
                        >
                          Download
                        </button>
                        {/* Tooltip */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-max pointer-events-none">
                          <div className="bg-[#1a1a24] border border-white/[0.08] rounded-lg px-3 py-2 text-[11px] text-slate-300 shadow-xl whitespace-nowrap">
                            Mock &mdash; download would deliver the Agent Package
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-400">
                      <span>Order: {grant.purchase.orderNo}</span>
                      <span className="w-px h-3 bg-white/[0.06]" />
                      <span>Granted: {grant.createdAt.toLocaleDateString('zh-CN')}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
