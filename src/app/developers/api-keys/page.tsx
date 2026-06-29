import { DEMO_API_KEYS } from '@/lib/demo-api-keys';
import { DEMO_RUNTIME_KEY } from '@/lib/api-key-auth';
import Link from 'next/link';
import { cookies } from 'next/headers';
import type { Metadata } from 'next';
import { t, type Lang } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'API 密钥 — AgentHR 开发者平台',
  description: 'Manage your AgentHR mock API keys.',
};

export default function ApiKeysPage() {
  const lang = (cookies().get('lang')?.value as Lang) || 'zh';
  const apiKeys = [
    {
      id: 'demo_runtime_key_001',
      prefix: 'aghr_mock_',
      hash: 'demo_key',
      label: '🔑 Demo Runtime Key',
      status: 'ACTIVE' as const,
      scopes: ['read:agents', 'write:runs', 'read:usage'],
      created: '2026-01-01',
    },
    ...DEMO_API_KEYS,
  ];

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
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <span className="section-eyebrow">{t('dev.title', lang)}</span>
            <h1 className="section-title">{t('dev.apiKeys', lang)}</h1>
            <p className="section-subtitle">{t('dev.subtitle', lang)}</p>
          </div>
          <div className="relative group">
            <button
              disabled
              className="btn-primary opacity-50 cursor-not-allowed"
              title="Mock — no real key creation"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              {t('dev.createKey', lang)}
            </button>
            <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity bottom-full mb-2 left-1/2 -translate-x-1/2 pointer-events-none">
              <div className="bg-slate-800 text-xs text-slate-300 px-3 py-1.5 rounded-lg whitespace-nowrap border border-white/[0.08] shadow-lg">
                Mock &mdash; no real key creation
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mock Banner */}
      <section className="reveal-section">
        <div className="card-outer border-amber-500/20">
          <div className="card-inner">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
              <p className="text-sm text-slate-300">
                <strong className="text-amber-300">Mock API 密钥</strong> &mdash; 不存储真实密钥。这些密钥仅为集成测试模拟。所有 API 端点无论使用哪个密钥均返回 mock 数据。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Notice */}
      <section className="reveal-section">
        <div className="card-outer border-indigo-500/20">
          <div className="card-inner">
            <p className="text-xs text-indigo-300 leading-relaxed">
              These are demo keys. No real authentication. All calls return mock data.
            </p>
          </div>
        </div>
      </section>

      {/* Demo Runtime Key Callout */}
      <section className="reveal-section">
        <div className="card-outer border-green-500/20">
          <div className="card-inner">
            <div className="flex items-start gap-3 mb-3">
              <svg className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
              <div>
                <h3 className="text-sm font-semibold text-green-300">Demo Runtime Key — 始终可用</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  无需数据库 seed 即可使用。在 <code>Authorization</code> 头中传入以下内容：
                </p>
              </div>
            </div>
            <div className="bg-black/40 border border-green-500/10 rounded-lg p-3">
              <code className="text-sm font-mono text-green-300 break-all select-all">
                Authorization: Bearer {DEMO_RUNTIME_KEY}
              </code>
            </div>
          </div>
        </div>
      </section>

      {/* Keys List */}
      <section className="reveal-section">
        {apiKeys.length === 0 ? (
          <div className="card-outer">
            <div className="card-inner py-12 text-center">
              <svg className="w-10 h-10 text-slate-500 mx-auto mb-3" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
              </svg>
              <p className="text-slate-400 text-sm">未找到 API 密钥。</p>
              <p className="text-xs text-slate-500 mt-1">&ldquo;创建 API 密钥&rdquo;按钮在此 mock 版本中已禁用。</p>
            </div>
          </div>
        ) : (
          <div className="card-outer">
            <div className="card-inner p-0 overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/[0.06]">
                    <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-[0.05em] px-5 py-3">Label</th>
                    <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-[0.05em] px-5 py-3">Key</th>
                    <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-[0.05em] px-5 py-3">Scopes</th>
                    <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-[0.05em] px-5 py-3">Status</th>
                    <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-[0.05em] px-5 py-3">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {apiKeys.map((key) => (
                    <tr key={key.id} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-3.5">
                        <span className="text-sm font-medium text-white">{key.label}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <code className="text-xs font-mono bg-white/[0.05] text-slate-300 px-2 py-1 rounded">
                          {key.prefix}{key.hash}
                        </code>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex flex-wrap gap-1">
                          {key.scopes.length > 0 ? (
                            key.scopes.map((s) => (
                              <span key={s} className="badge-surface text-[10px]">{s}</span>
                            ))
                          ) : (
                            <span className="text-xs text-slate-500">none</span>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        {key.status === 'ACTIVE' ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-green-500/[0.10] text-green-300 border border-green-500/[0.14]">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                            ACTIVE
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-red-500/[0.10] text-red-300 border border-red-500/[0.14]">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                            REVOKED
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-sm text-slate-400">{key.created}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
