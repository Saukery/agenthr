import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'API Keys — AgentHR Developer Platform',
  description: 'Manage your AgentHR mock API keys.',
};

export default async function ApiKeysPage() {
  const apiKeys = await prisma.apiKeyMock.findMany({
    include: {
      developer: {
        select: { name: true, handle: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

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
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <span className="section-eyebrow">Developer Platform</span>
            <h1 className="section-title">API Keys</h1>
            <p className="section-subtitle">Manage your mock API keys for agent runtime access.</p>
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
              Create API Key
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
                <strong className="text-amber-300">Mock API Keys</strong> &mdash; No real secrets stored. These keys are simulated for integration testing only. All API endpoints return mock data regardless of the key used.
              </p>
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
              <p className="text-slate-400 text-sm">No API keys found.</p>
              <p className="text-xs text-slate-500 mt-1">The &quot;Create API Key&quot; button is disabled in this mock version.</p>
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
                    <th className="text-left text-xs font-medium text-slate-400 uppercase tracking-[0.05em] px-5 py-3">Developer</th>
                  </tr>
                </thead>
                <tbody>
                  {apiKeys.map((key) => {
                    let scopes: string[] = [];
                    try {
                      scopes = JSON.parse(key.scopesJson);
                    } catch {
                      scopes = [];
                    }

                    return (
                      <tr key={key.id} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02] transition-colors">
                        <td className="px-5 py-3.5">
                          <span className="text-sm font-medium text-white">{key.label}</span>
                        </td>
                        <td className="px-5 py-3.5">
                          <code className="text-xs font-mono bg-white/[0.05] text-slate-300 px-2 py-1 rounded">
                            {key.keyPrefix}...{key.keyHashMock.slice(-6)}
                          </code>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex flex-wrap gap-1">
                            {scopes.length > 0 ? (
                              scopes.map((s) => (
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
                          <span className="text-sm text-slate-400">
                            {key.createdAt.toLocaleDateString('zh-CN')}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="text-sm text-slate-400">{key.developer.name}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
