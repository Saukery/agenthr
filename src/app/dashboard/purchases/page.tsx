import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Purchases — AgentHR',
  description: 'View your mock purchase history.',
};

const statusStyles: Record<string, string> = {
  PAID: 'bg-emerald-500/[0.10] text-emerald-300 border border-emerald-500/[0.14]',
  PENDING: 'bg-amber-500/[0.10] text-amber-300 border border-amber-500/[0.14]',
  CANCELLED: 'bg-white/[0.04] text-slate-400 border border-white/[0.08]',
  REFUNDED: 'bg-red-500/[0.10] text-red-300 border border-red-500/[0.14]',
};

const statusLabels: Record<string, string> = {
  PAID: 'Paid',
  PENDING: 'Pending',
  CANCELLED: 'Cancelled',
  REFUNDED: 'Refunded',
};

export default async function PurchasesPage() {
  const user = await prisma.mockUser.findFirst({
    orderBy: { createdAt: 'asc' },
  });

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto reveal-section">
        <h1 className="section-title">My Purchases</h1>
        <p className="section-subtitle">No mock user found. Seed the database first.</p>
      </div>
    );
  }

  const purchases = await prisma.purchase.findMany({
    where: { userId: user.id },
    include: {
      agent: {
        include: {
          role: true,
          industry: true,
          riskLevel: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <section className="reveal-section">
        <span className="section-eyebrow">Dashboard</span>
        <h1 className="section-title">My Purchases</h1>
        <p className="section-subtitle">
          View your purchase history. All data is mock &mdash; no real transactions.
        </p>
        <div className="flex items-center gap-3 mt-4">
          <Link href="/dashboard/downloads" className="btn-ghost text-sm">
            My Downloads
          </Link>
          <Link href="/pricing" className="btn-ghost text-sm">
            Pricing
          </Link>
        </div>
      </section>

      {purchases.length === 0 ? (
        <section className="reveal-section">
          <div className="card-outer">
            <div className="card-inner text-center py-12">
              <div className="w-14 h-14 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                </svg>
              </div>
              <h2 className="text-base font-semibold text-slate-200">No purchases yet</h2>
              <p className="text-sm text-slate-300 mt-1">
                Browse agents and try a mock purchase.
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
            {purchases.map((purchase) => {
              const agent = purchase.agent;
              const riskCode = agent.riskLevel.code;
              const isR3R4 = riskCode === 'R3' || riskCode === 'R4';
              const statusStyle = statusStyles[purchase.status] || statusStyles.PENDING;

              return (
                <Link
                  key={purchase.id}
                  href={`/orders/${purchase.orderNo}`}
                  className="card-hover block"
                >
                  <div className="card-inner">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-semibold text-white truncate">
                            {agent.name}
                          </h3>
                          {isR3R4 && (
                            <span className="badge-surface text-[10px] text-amber-300 border-amber-500/20 bg-amber-500/[0.06]">
                              {riskCode} Warning
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5 font-mono">
                          {purchase.orderNo}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-sm font-medium text-white">
                          {purchase.amountCny.toFixed(2)} {purchase.currency}
                        </div>
                        <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium mt-1 ${statusStyle}`}>
                          {statusLabels[purchase.status] || purchase.status}
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-[11px] text-slate-400">
                      <span>{purchase.createdAt.toLocaleDateString('zh-CN')}</span>
                      <span className="w-px h-3 bg-white/[0.06]" />
                      <span>{purchase.paymentMode === 'mock' ? 'Mock Pay' : purchase.paymentMode}</span>
                    </div>
                    {isR3R4 && (
                      <div className="mt-2 text-[11px] text-amber-400/70">
                        Note: {riskCode} agent purchased as mock data. Real purchase of {riskCode} agents is blocked in V0.3.
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
