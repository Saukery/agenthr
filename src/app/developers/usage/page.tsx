import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Usage & Billing — AgentHR Developer Platform',
  description: 'View your mock usage and billing for AgentHR agent runtime.',
};

export default async function UsagePage() {
  // Fetch first developer's balance and usage
  const developer = await prisma.developerAccount.findFirst({
    include: {
      balances: true,
      usageLogs: {
        orderBy: { createdAt: 'desc' },
        take: 50,
      },
    },
    orderBy: { createdAt: 'asc' },
  });

  const balance = developer?.balances[0] ?? null;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <section className="reveal-section">
        <Link
          href="/developers"
          className="text-sm text-slate-400 hover:text-white mb-4 inline-block transition-colors"
        >
          &larr; Back to Developer Platform
        </Link>
        <span className="section-eyebrow">Developer Platform</span>
        <h1 className="section-title">Usage &amp; Billing</h1>
        <p className="section-subtitle">Monitor your mock agent runtime usage.</p>
      </section>

      {/* Balance Card */}
      <section className="reveal-section">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="card-outer">
            <div className="card-inner text-center">
              <p className="text-xs text-slate-400 uppercase tracking-[0.08em] mb-1">Balance</p>
              <p className="text-3xl font-bold text-white">
                {balance ? `¥${(balance.balanceCents / 100).toFixed(2)}` : '¥0.00'}
              </p>
              <p className="text-xs text-slate-500 mt-1">CNY</p>
            </div>
          </div>
          <div className="card-outer">
            <div className="card-inner text-center">
              <p className="text-xs text-slate-400 uppercase tracking-[0.08em] mb-1">Monthly Runs</p>
              <p className="text-3xl font-bold text-white">
                {balance ? balance.monthlyIncludedRuns : '100'}
              </p>
              <p className="text-xs text-slate-500 mt-1">included per month</p>
            </div>
          </div>
          <div className="card-outer">
            <div className="card-inner text-center">
              <p className="text-xs text-slate-400 uppercase tracking-[0.08em] mb-1">Remaining Runs</p>
              <p className="text-3xl font-bold text-white">
                {balance
                  ? Math.max(0, balance.monthlyIncludedRuns - balance.usedRunsThisMonth)
                  : '0'}
              </p>
              <p className="text-xs text-slate-500 mt-1">this month</p>
            </div>
          </div>
        </div>
      </section>

      {/* Usage Log Table */}
      <section className="reveal-section">
        <h2 className="text-lg font-semibold text-white mb-4">Usage Log</h2>
        {!developer || developer.usageLogs.length === 0 ? (
          <div className="card-outer">
            <div className="card-inner py-12 text-center">
              <svg className="w-10 h-10 text-slate-500 mx-auto mb-3" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
              </svg>
              <p className="text-sm text-slate-400">No usage logs yet.</p>
              <p className="text-xs text-slate-500 mt-1">Usage logs will appear here as you call agents via the API.</p>
            </div>
          </div>
        ) : (
          <div className="card-outer">
            <div className="card-inner p-0 overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-[0.05em] px-5 py-3">Event</th>
                    <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-[0.05em] px-5 py-3">Amount</th>
                    <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-[0.05em] px-5 py-3">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {developer.usageLogs.map((log) => (
                    <tr key={log.id} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-indigo-500/[0.10] text-indigo-300 border border-indigo-500/[0.14]">
                          {log.eventType}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-sm text-slate-300 font-mono">
                          {log.amountCents >= 0 ? '+' : ''}
                          {log.amountCents} credits
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-sm text-slate-400">
                          {log.createdAt.toLocaleString('zh-CN')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {developer.usageLogs.length === 50 && (
              <div className="px-5 py-3 border-t border-white/[0.04]">
                <p className="text-xs text-slate-500">Showing last 50 entries</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Mock Notice */}
      <section className="reveal-section">
        <div className="card-outer border-amber-500/20">
          <div className="card-inner">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
              <p className="text-sm text-slate-300">
                <strong className="text-amber-300">Mock Billing</strong> &mdash; No real charges. All balance and usage data shown here is mock/simulated for integration testing. No actual payments or billing occur.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
