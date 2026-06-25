import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ agent: string }>;
  searchParams: Promise<{ orderNo?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { agent: slug } = await params;
  const agent = await prisma.agent.findUnique({
    where: { slug },
    select: { name: true },
  });
  if (!agent) return { title: 'Purchase Success — AgentHR' };
  return {
    title: `Purchase Success — ${agent.name} — AgentHR`,
  };
}

export default async function CheckoutSuccessPage({ params, searchParams }: Props) {
  const { agent: slug } = await params;
  const { orderNo } = await searchParams;

  const agent = await prisma.agent.findUnique({
    where: { slug },
    select: { id: true, name: true, price: true, slug: true },
  });

  if (!agent) notFound();

  // Try to find the Purchase record from DB
  const purchase = orderNo
    ? await prisma.purchase.findUnique({
        where: { orderNo },
        include: { grant: true, licenses: true },
      })
    : null;

  const displayOrderNo = purchase?.orderNo || orderNo || 'N/A';
  const displayAmount = purchase
    ? `${purchase.amountCny.toFixed(2)} ${purchase.currency}`
    : agent.price;
  const hasActiveGrant = purchase?.grant?.status === 'ACTIVE';

  return (
    <div className="max-w-xl mx-auto reveal-section">
      {/* Success Card */}
      <div className="card-outer mt-8">
        <div className="card-inner text-center py-12">
          {/* Success Checkmark */}
          <div className="w-20 h-20 rounded-full bg-emerald-500/[0.08] border border-emerald-500/[0.15] flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-emerald-300" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>

          <h1 className="text-2xl font-bold text-white tracking-[-0.02em]">
            权益获取成功 / Purchase Successful
          </h1>
          <p className="text-slate-300 mt-2">
            <strong className="text-white">{agent.name}</strong> 已获得下载权益
            <br />
            <span className="text-sm">You have obtained download entitlement for {agent.name}.</span>
          </p>

          {/* Order Details */}
          <div className="mt-8 glass-panel p-5 text-left space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Order No.</span>
              <span className="text-white font-mono">{displayOrderNo}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Agent</span>
              <span className="text-white">{agent.name}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Amount</span>
              <span className="text-white font-medium">{displayAmount}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">下载权益 / Download Entitlement</span>
              <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                hasActiveGrant
                  ? 'bg-emerald-500/[0.10] text-emerald-300 border border-emerald-500/[0.14]'
                  : 'bg-amber-500/[0.10] text-amber-300 border border-amber-500/[0.14]'
              }`}>
                {hasActiveGrant ? 'Active' : 'Pending'}
              </span>
            </div>
          </div>

          {/* Action Links */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link href={`/orders/${displayOrderNo}`} className="btn-primary">
              查看订单 / View Order
            </Link>
            <Link href="/dashboard/downloads" className="btn-ghost">
              我的下载 / My Downloads
            </Link>
            <Link href="/dashboard/purchases" className="btn-ghost">
              我的订单 / My Purchases
            </Link>
          </div>

          {/* Mock Notice */}
          <div className="mt-6">
            <span className="badge-surface text-[10px]">
              Mock Purchase &mdash; 当前为本地模拟支付，所有订单仅本地有效
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-3">
            This is a simulated purchase flow. No real money has been charged.
            <br />
            All order data is stored locally in SQLite.
          </p>
        </div>
      </div>
    </div>
  );
}
