import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ orderNo: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { orderNo } = await params;
  return {
    title: `Order ${orderNo} — AgentHR`,
    description: `Order details for ${orderNo}.`,
  };
}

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

function maskLicenseKey(key: string): string {
  if (key.length <= 8) {
    return key.slice(0, 4) + '****';
  }
  return key.slice(0, 4) + '****' + key.slice(-4);
}

export default async function OrderDetailPage({ params }: Props) {
  const { orderNo } = await params;

  const purchase = await prisma.purchase.findUnique({
    where: { orderNo },
    include: {
      agent: {
        include: {
          role: true,
          industry: true,
          riskLevel: true,
        },
      },
      grant: true,
      licenses: true,
    },
  });

  if (!purchase) notFound();

  const riskCode = purchase.agent.riskLevel.code;
  const isR3R4 = riskCode === 'R3' || riskCode === 'R4';
  const statusStyle = statusStyles[purchase.status] || statusStyles.PENDING;

  const grantStatusStyle =
    purchase.grant?.status === 'ACTIVE'
      ? 'bg-emerald-500/[0.10] text-emerald-300 border border-emerald-500/[0.14]'
      : purchase.grant?.status === 'EXPIRED'
        ? 'bg-amber-500/[0.10] text-amber-300 border border-amber-500/[0.14]'
        : 'bg-red-500/[0.10] text-red-300 border border-red-500/[0.14]';

  return (
    <div className="max-w-3xl mx-auto reveal-section">
      <Link
        href="/dashboard/purchases"
        className="text-sm text-slate-300 hover:text-white mb-6 inline-block"
      >
        &larr; 返回 My Purchases
      </Link>

      <h1 className="section-title">Order Detail</h1>
      <p className="section-subtitle">Mock order &mdash; no real payment</p>

      {/* Order Info Card */}
      <div className="card-outer mt-8">
        <div className="card-inner">
          <div className="flex items-start justify-between">
            <h2 className="text-lg font-bold text-white">Order</h2>
            <span className={`inline-block px-3 py-0.5 rounded-full text-xs font-medium ${statusStyle}`}>
              {statusLabels[purchase.status] || purchase.status}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
            <div>
              <span className="text-slate-400">Order No.</span>
              <p className="text-white font-mono mt-0.5">{purchase.orderNo}</p>
            </div>
            <div>
              <span className="text-slate-400">Amount</span>
              <p className="text-white font-medium mt-0.5">
                {purchase.amountCny.toFixed(2)} {purchase.currency}
              </p>
            </div>
            <div>
              <span className="text-slate-400">Payment Provider</span>
              <p className="text-white mt-0.5">{purchase.paymentProvider || 'N/A'}</p>
            </div>
            <div>
              <span className="text-slate-400">Payment Mode</span>
              <p className="text-white mt-0.5">
                {purchase.paymentMode === 'mock' ? 'Mock Pay' : purchase.paymentMode}
              </p>
            </div>
            <div>
              <span className="text-slate-400">Created</span>
              <p className="text-white mt-0.5">
                {purchase.createdAt.toLocaleDateString('zh-CN')}{' '}
                {purchase.createdAt.toLocaleTimeString('zh-CN')}
              </p>
            </div>
            <div>
              <span className="text-slate-400">Paid At</span>
              <p className="text-white mt-0.5">
                {purchase.paidAt
                  ? `${purchase.paidAt.toLocaleDateString('zh-CN')} ${purchase.paidAt.toLocaleTimeString('zh-CN')}`
                  : 'N/A'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Agent Info Card */}
      <div className="card-outer mt-4">
        <div className="card-inner">
          <h3 className="text-sm font-semibold text-slate-200 mb-3">Agent</h3>
          <div className="flex items-start justify-between">
            <div>
              <Link
                href={`/agents/${purchase.agent.slug}`}
                className="text-base font-semibold text-white hover:text-indigo-300 transition-colors"
              >
                {purchase.agent.name}
              </Link>
              <p className="text-sm text-slate-300 mt-0.5">{purchase.agent.tagline}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="badge-surface">{purchase.agent.role.nameZh}</span>
                <span className="badge-surface">{purchase.agent.industry.nameZh}</span>
                <span className="badge-risk" style={{ backgroundColor: purchase.agent.riskLevel.color }}>
                  {purchase.agent.riskLevel.code}
                </span>
              </div>
            </div>
          </div>
          {isR3R4 && (
            <div className="mt-3 text-xs text-amber-400/70 bg-amber-500/[0.04] border border-amber-500/[0.10] rounded-lg px-3 py-2">
              {riskCode} agent &mdash; purchase is blocked in V0.3 for real transactions. This record is mock data for display purposes only.
            </div>
          )}
        </div>
      </div>

      {/* Download Grant Section */}
      <div className="card-outer mt-4">
        <div className="card-inner">
          <h3 className="text-sm font-semibold text-slate-200 mb-3">Download Grant</h3>
          {purchase.grant ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Package Path</span>
                <span className="text-white font-mono text-xs truncate ml-4 max-w-[60%]">
                  {purchase.grant.packagePath}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Status</span>
                <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-medium ${grantStatusStyle}`}>
                  {purchase.grant.status}
                </span>
              </div>
              {purchase.grant.expiresAt && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Expires At</span>
                  <span className="text-white">
                    {purchase.grant.expiresAt.toLocaleDateString('zh-CN')}
                  </span>
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-slate-400">No download grant associated with this order.</p>
          )}
        </div>
      </div>

      {/* License Keys Section */}
      <div className="card-outer mt-4">
        <div className="card-inner">
          <h3 className="text-sm font-semibold text-slate-200 mb-3">License Keys</h3>
          {purchase.licenses.length > 0 ? (
            <div className="space-y-2">
              {purchase.licenses.map((license) => (
                <div
                  key={license.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                >
                  <span className="font-mono text-sm text-white tracking-[0.02em]">
                    {maskLicenseKey(license.key)}
                  </span>
                  <span className="text-xs text-slate-400">
                    {license.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400">No license keys issued for this order.</p>
          )}
        </div>
      </div>

      {/* Mock Notice */}
      <div className="card-outer mt-4">
        <div className="card-inner border-l-2 border-amber-500/20">
          <p className="text-xs text-slate-400 leading-relaxed">
            <strong className="text-amber-300">Mock Order &mdash; No real payment.</strong>
            <br />
            This order record is generated for demonstration purposes. No real transaction has occurred.
            V0.4 will integrate Alipay Sandbox for sandbox payment testing.
          </p>
        </div>
      </div>
    </div>
  );
}
