import { DEMO_USAGE } from '@/lib/demo-api-keys';
import Link from 'next/link';
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { t, type Lang } from '@/lib/i18n';

export const metadata: Metadata = {
  title: '用量与账单 — AgentHR 开发者平台',
  description: 'View your mock usage and billing for AgentHR agent runtime.',
};

export default function UsagePage() {
  const lang = (cookies().get('lang')?.value as Lang) || 'zh';
  const usage = DEMO_USAGE;
  const successRate = usage.totalCalls > 0
    ? ((usage.succeededCalls / usage.totalCalls) * 100).toFixed(1)
    : '0.0';

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <section className="reveal-section">
        <Link
          href="/developers"
          className="text-sm text-slate-400 hover:text-white mb-4 inline-block transition-colors"
        >
          &larr; {t('dev.back', lang)}
        </Link>
        <span className="section-eyebrow">{t('dev.title', lang)}</span>
        <h1 className="section-title">{t('dev.apiUsage', lang)}</h1>
        <p className="section-subtitle">{t('dev.usageSubtitle', lang)}</p>
      </section>

      {/* Call Stats Cards */}
      <section className="reveal-section">
        <div className="grid md:grid-cols-4 gap-4">
          <div className="card-outer">
            <div className="card-inner text-center">
              <p className="text-xs text-slate-400 uppercase tracking-[0.08em] mb-1">{t('dev.totalCalls', lang)}</p>
              <p className="text-3xl font-bold text-white">{usage.totalCalls}</p>
              <p className="text-xs text-slate-500 mt-1">Total Calls</p>
            </div>
          </div>
          <div className="card-outer">
            <div className="card-inner text-center">
              <p className="text-xs text-slate-400 uppercase tracking-[0.08em] mb-1">{t('dev.succeeded', lang)}</p>
              <p className="text-3xl font-bold text-green-400">{usage.succeededCalls}</p>
              <p className="text-xs text-slate-500 mt-1">Succeeded</p>
            </div>
          </div>
          <div className="card-outer">
            <div className="card-inner text-center">
              <p className="text-xs text-slate-400 uppercase tracking-[0.08em] mb-1">{t('dev.failedCalls', lang)}</p>
              <p className="text-3xl font-bold text-red-400">{usage.failedCalls}</p>
              <p className="text-xs text-slate-500 mt-1">Failed</p>
            </div>
          </div>
          <div className="card-outer">
            <div className="card-inner text-center">
              <p className="text-xs text-slate-400 uppercase tracking-[0.08em] mb-1">{t('dev.successRate', lang)}</p>
              <p className="text-3xl font-bold text-indigo-400">{successRate}%</p>
              <p className="text-xs text-slate-500 mt-1">Success Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Calls Table */}
      <section className="reveal-section">
        <h2 className="text-lg font-semibold text-white mb-4">{t('dev.recentCalls', lang)}</h2>
        {usage.recentCalls.length === 0 ? (
          <div className="card-outer">
            <div className="card-inner py-12 text-center">
              <svg className="w-10 h-10 text-slate-500 mx-auto mb-3" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
              </svg>
              <p className="text-sm text-slate-400">{t('dev.noUsage', lang)}</p>
              <p className="text-xs text-slate-500 mt-1">{t('dev.noUsageHint', lang)}</p>
            </div>
          </div>
        ) : (
          <div className="card-outer">
            <div className="card-inner p-0 overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-[0.05em] px-5 py-3">Timestamp</th>
                    <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-[0.05em] px-5 py-3">Agent</th>
                    <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-[0.05em] px-5 py-3">Status</th>
                    <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-[0.05em] px-5 py-3">Cost (cents)</th>
                  </tr>
                </thead>
                <tbody>
                  {usage.recentCalls.map((call, i) => (
                    <tr key={i} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-3.5">
                        <span className="text-sm text-slate-400 font-mono text-xs">{call.timestamp}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-indigo-500/[0.10] text-indigo-300 border border-indigo-500/[0.14]">
                          {call.agent}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        {call.status === 'succeeded' ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-green-500/[0.10] text-green-300 border border-green-500/[0.14]">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                            succeeded
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-red-500/[0.10] text-red-300 border border-red-500/[0.14]">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                            failed
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-sm text-slate-300 font-mono">{call.costCents}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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
                <strong className="text-amber-300">Mock 用量</strong> &mdash; 无真实费用。此处显示的所有用量数据均为 mock/模拟，用于集成测试。不涉及真实支付或账单。
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
