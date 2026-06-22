import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ agent: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { agent: slug } = await params;
  const agent = await prisma.agent.findUnique({
    where: { slug },
    select: { name: true },
  });
  if (!agent) return { title: 'Payment Success — AgentHR' };
  return {
    title: `Payment Success — ${agent.name} — AgentHR`,
  };
}

function generateMockOrderNo(): string {
  const seq = String(Math.floor(Math.random() * 9999)).padStart(4, '0');
  return `ORD-2026-${seq}`;
}

export default async function CheckoutSuccessPage({ params }: Props) {
  const { agent: slug } = await params;
  const agent = await prisma.agent.findUnique({
    where: { slug },
    select: { id: true, name: true, price: true, slug: true },
  });

  if (!agent) notFound();

  const mockOrderNo = generateMockOrderNo();
  const mockAmount = agent.price;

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
            Payment Successful
          </h1>
          <p className="text-slate-300 mt-2">
            Your mock purchase of <strong className="text-white">{agent.name}</strong> has been processed.
          </p>

          {/* Order Details */}
          <div className="mt-8 glass-panel p-5 text-left space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Order No.</span>
              <span className="text-white font-mono">{mockOrderNo}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Agent</span>
              <span className="text-white">{agent.name}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Amount</span>
              <span className="text-white font-medium">{mockAmount}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Status</span>
              <span className="badge-brand text-[10px]">PAID (Mock)</span>
            </div>
          </div>

          {/* Action Links */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link href="/dashboard/purchases" className="btn-primary">
              View Purchases
            </Link>
            <Link href="/dashboard/downloads" className="btn-ghost">
              Downloads
            </Link>
          </div>

          {/* Mock Notice */}
          <div className="mt-6">
            <span className="badge-surface text-[10px]">
              Mock Payment Success &mdash; No real transaction occurred
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-3">
            This is a simulated payment flow. No real money has been charged.<br />
            V0.4 will integrate Alipay Sandbox for sandbox payment testing.
          </p>
        </div>
      </div>
    </div>
  );
}
