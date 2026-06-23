import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllCatalogAgents } from '@/lib/agent-catalog';
import { CATEGORIES } from '@/lib/agent-categories';

export const metadata: Metadata = {
  title: 'Real Agent Packages — AgentHR',
  description: 'Ready-to-deploy AI agent packages across 5 product tracks.',
};

// ─── Colour map by category ──────────────────────────────────────────────────
const CATEGORY_COLORS: Record<string, { border: string; text: string; bg: string }> = {
  'ai-workflow-dev':    { border: 'border-indigo-500/30', text: 'text-indigo-300', bg: 'bg-indigo-950/30' },
  'docs-business':      { border: 'border-blue-500/30',   text: 'text-blue-300',   bg: 'bg-blue-950/30' },
  'content-ecommerce':  { border: 'border-pink-500/30',   text: 'text-pink-300',   bg: 'bg-pink-950/30' },
  'sales-support':      { border: 'border-amber-500/30',  text: 'text-amber-300',  bg: 'bg-amber-950/30' },
  'industry-vertical':  { border: 'border-emerald-500/30',text: 'text-emerald-300',bg: 'bg-emerald-950/30' },
};

// ─── Component ────────────────────────────────────────────────────────────
export default async function RealAgentsPage() {
  const catalogAgents = getAllCatalogAgents();

  return (
    <div className="space-y-10 reveal-section">

      {/* ── Redirect banner ───────────────────────────────────────── */}
      <div className="card-outer border-indigo-700/30">
        <div className="card-inner p-8 text-center">
          <h1 className="text-2xl font-bold text-white tracking-[-0.02em]">
            Real Agents 已整合到 Agent 市场
          </h1>
          <p className="text-sm text-slate-300 mt-3 max-w-xl mx-auto leading-relaxed">
            Real Agent Packages are now integrated into the unified Agents marketplace.
            Browse all ready-to-deploy agents, filter by status and category, and find
            what you need in one place.
          </p>
          <div className="flex items-center justify-center gap-3 mt-6">
            <Link
              href="/agents?status=ready"
              className="btn-primary inline-flex items-center gap-2"
            >
              Browse Agents
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-black/10 text-xs">&rarr;</span>
            </Link>
            <Link
              href="/agents"
              className="btn-ghost"
            >
              All Agents
            </Link>
          </div>
        </div>
      </div>

      {/* ── Quick reference cards ──────────────────────────────────── */}
      <div>
        <h2 className="text-lg font-bold text-white">All Real Agent Packages ({catalogAgents.length})</h2>
        <p className="text-sm text-slate-400 mt-1">参考列表 — 完整信息请访问 Agent 市场</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 card-stagger">
        {catalogAgents.map((agent) => {
          const color = CATEGORY_COLORS[agent.category] || CATEGORY_COLORS['ai-workflow-dev'];
          return (
            <div key={agent.slug} className="card-hover p-5">
              <div className="flex items-start justify-between gap-2 mb-3">
                <span
                  className={`px-2 py-0.5 rounded text-xs font-medium ${color.bg} ${color.text} border ${color.border}`}
                >
                  {CATEGORIES.find((c) => c.key === agent.category)?.enLabel || agent.category}
                </span>
                <span className="px-2 py-0.5 rounded text-xs font-semibold bg-green-950/50 text-green-400 border border-green-700 shrink-0">
                  Real Package Available
                </span>
              </div>

              <h3 className="font-semibold text-white text-lg">{agent.nameEn}</h3>
              <p className="text-sm text-slate-300 mt-1 line-clamp-2">{agent.descriptionEn}</p>

              {agent.status === 'ready' ? (
                <div className="mt-4 pt-3 border-t border-white/[0.06]">
                  <Link
                    href={`/agents/${agent.slug}`}
                    className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    View Details &rarr;
                  </Link>
                </div>
              ) : (
                <div className="mt-4 pt-3 border-t border-white/[0.06]">
                  <span className="text-sm text-slate-500">{agent.status === 'coming-soon' ? 'Coming Soon' : ''}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
