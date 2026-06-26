import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { checkoutAction } from './actions';

interface Props {
  params: Promise<{ agent: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { agent: slug } = await params;
  const agent = await prisma.agent.findUnique({
    where: { slug },
    select: { name: true, tagline: true },
  });
  if (!agent) return { title: 'Agent Not Found — Checkout' };
  return {
    title: `Checkout — ${agent.name} — AgentHR`,
    description: agent.tagline,
  };
}

const paymentMethods = [
  { id: 'mock', label: 'Mock Pay', description: 'Simulated payment — no real transaction', disabled: false },
  { id: 'alipay', label: 'Alipay (Coming Soon)', description: 'Alipay sandbox integration planned for V0.4', disabled: true },
  { id: 'wechat', label: 'WeChat Pay (Coming Soon)', description: 'WeChat Pay sandbox integration planned for V0.4', disabled: true },
  { id: 'bank', label: 'Bank Transfer (Coming Soon)', description: 'Direct bank transfer — coming in V0.4', disabled: true },
];

export default async function CheckoutPage({ params }: Props) {
  const { agent: slug } = await params;
  const agent = await prisma.agent.findUnique({
    where: { slug },
    include: {
      role: true,
      industry: true,
      riskLevel: true,
      tools: { include: { tool: true } },
    },
  });

  if (!agent) notFound();

  const riskCode = agent.riskLevel.code;
  const isBlocked = riskCode === 'R3' || riskCode === 'R4';

  return (
    <div className="max-w-2xl mx-auto reveal-section">
      <Link
        href={`/agents/${slug}`}
        className="text-sm text-slate-300 hover:text-white mb-6 inline-block"
      >
        &larr; 返回 Agent 详情
      </Link>

      <h1 className="section-title">Checkout</h1>
      <p className="section-subtitle">Mock purchase flow &mdash; no real payment</p>

      {isBlocked ? (
        /* R3/R4 blocked banner */
        <div className="card-outer mt-8">
          <div className="card-inner">
            <div className="flex flex-col items-center text-center py-8">
              <div className="w-16 h-16 rounded-full bg-red-500/[0.08] border border-red-500/[0.15] flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-red-300" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-red-300">
                {riskCode} agents are not purchasable in V0.3
              </h2>
              <p className="text-sm text-slate-300 mt-2 max-w-md">
                {riskCode === 'R4'
                  ? 'This agent involves regulated or high-risk capabilities. Purchase is blocked in V0.3 pending compliance review workflows in a future release.'
                  : 'This agent involves external API calls or third-party system operations. Purchase requires additional review and is not available in V0.3.'}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <Link href="/pricing" className="btn-ghost text-sm">
                  查看定价
                </Link>
                <Link href="/agents" className="btn-primary text-sm">
                  Browse Agents
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* R0-R2 checkout flow */
        <>
          {/* Agent Info Card */}
          <div className="card-outer mt-8">
            <div className="card-inner">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-bold text-white">{agent.name}</h2>
                  <p className="text-sm text-slate-300 mt-0.5">{agent.tagline}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="badge-surface">{agent.role.nameZh}</span>
                    <span className="badge-surface">{agent.industry.nameZh}</span>
                    <span className="badge-risk" style={{ backgroundColor: agent.riskLevel.color }}>
                      {agent.riskLevel.code}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-white">{agent.price}</div>
                  <span className="badge-surface text-[10px] mt-1">Mock Price</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="card-outer mt-4">
            <div className="card-inner">
              <h3 className="text-sm font-semibold text-slate-200 mb-3">Payment Method</h3>
              <div className="space-y-2">
                {paymentMethods.map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-colors cursor-pointer ${
                      method.disabled
                        ? 'border-white/[0.04] bg-white/[0.02] opacity-50 cursor-not-allowed'
                        : 'border-indigo-500/30 bg-indigo-500/[0.04]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.id}
                      defaultChecked={method.id === 'mock'}
                      disabled={method.disabled}
                      className="accent-indigo-500"
                    />
                    <div>
                      <div className="text-sm font-medium text-white">{method.label}</div>
                      <div className="text-xs text-slate-400">{method.description}</div>
                    </div>
                    {method.id === 'mock' && (
                      <span className="ml-auto badge-surface text-[10px]">Selected</span>
                    )}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Purchase Section */}
          <div className="card-outer mt-4">
            <div className="card-inner">
              <h3 className="text-sm font-semibold text-slate-200 mb-2">确认获取权益 / Confirm Purchase</h3>
              <p className="text-xs text-slate-400 mb-4">
                当前为本地模拟支付，所有订单仅本地有效。
                <br />
                This is a local mock payment simulation. All orders are locally scoped.
              </p>
              <form action={checkoutAction}>
                <input type="hidden" name="slug" value={slug} />
                <button
                  type="submit"
                  className="btn-primary w-full justify-center text-base"
                >
                  确认获取权益 / Confirm Purchase &mdash; {agent.price}
                </button>
              </form>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
