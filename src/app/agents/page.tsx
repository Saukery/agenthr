import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { CATEGORIES, AGENT_CATEGORY_MAP } from '@/lib/agent-categories';
import { getAllCatalogAgents } from '@/lib/agent-catalog';
import { getAgentRating } from '@/lib/agent-ratings';
import { searchAgents } from '@/lib/agent-search';
import { AgentSearchBox } from '@/components/agent/agent-search-box';
import { cookies } from 'next/headers';
import { t, type Lang } from '@/lib/i18n';

interface Props {
  searchParams: Promise<{
    category?: string;
    role?: string;
    industry?: string;
    tool?: string;
    riskLevel?: string;
    status?: string;
    q?: string;
  }>;
}

const STATUS_FILTERS: { key: string }[] = [
  { key: 'all' },
  { key: 'ready' },
  { key: 'demo' },
  { key: 'coming-soon' },
];

const STATUS_BADGE: Record<string, string> = {
  ready:       'bg-emerald-950/50 text-emerald-300 border-emerald-700',
  demo:        'bg-slate-950/50 text-slate-300 border-slate-700',
  'coming-soon': 'bg-amber-950/50 text-amber-300 border-amber-700',
  blocked:     'bg-red-950/50 text-red-300 border-red-700',
};

const RISK_BG: Record<string, string> = {
  'R0': '#065f46',
  'R1': '#166534',
  'R2': '#854d0e',
  'R3': '#92400e',
  'R4': '#991b1b',
};

const RISK_COLORS: Record<string, string> = {
  R0: '#22c55e',
  R1: '#3b82f6',
  R2: '#f59e0b',
  R3: '#ef4444',
  R4: '#7c3aed',
};

export default async function AgentsPage({ searchParams }: Props) {
  const params = await searchParams;
  const lang = (cookies().get('lang')?.value as Lang) || 'zh';
  const currentStatus = params.status || 'all';
  const currentCategory = params.category || 'all';
  const q = params.q || '';

  // ── Fetch DB agents with role/industry/tool/risk filters ──
  const dbAgents = await prisma.agent.findMany({
    where: {
      ...(params.role ? { role: { slug: params.role } } : {}),
      ...(params.industry ? { industry: { slug: params.industry } } : {}),
      ...(params.riskLevel ? { riskLevel: { slug: params.riskLevel } } : {}),
      ...(params.tool ? { tools: { some: { tool: { slug: params.tool } } } } : {}),
    },
    include: {
      role: true,
      industry: true,
      riskLevel: true,
      tools: { include: { tool: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  // ── Fetch approved user submissions ──
  const approvedSubmissions = await prisma.agentSubmission.findMany({
    where: { status: 'APPROVED' },
    include: { creator: true },
    orderBy: { updatedAt: 'desc' },
  });

  // ── Category filter: DB agents via AGENT_CATEGORY_MAP, catalog via .category ──
  const filteredDb = currentCategory !== 'all'
    ? dbAgents.filter((a) => AGENT_CATEGORY_MAP[a.slug] === currentCategory)
    : dbAgents;

  const allCatalog = getAllCatalogAgents();
  const filteredCatalog = currentCategory !== 'all'
    ? allCatalog.filter((a) => a.category === currentCategory)
    : allCatalog;

  // ── Status filter ──
  let shownDb: typeof filteredDb = [];
  let shownCatalog: typeof filteredCatalog = [];

  if (currentStatus === 'all') {
    shownDb = filteredDb;
    shownCatalog = filteredCatalog;
  } else if (currentStatus === 'demo') {
    shownDb = filteredDb;
    shownCatalog = [];
  } else {
    shownDb = [];
    shownCatalog = filteredCatalog.filter((a) => a.status === currentStatus);
  }

  const totalCount = shownDb.length + shownCatalog.length;

  // ── Search via q param ──
  const searchResults = q ? searchAgents(q) : null;
  const searchResultSlugs = searchResults ? new Set(searchResults.map((a) => a.slug)) : null;
  if (searchResultSlugs) {
    shownCatalog = shownCatalog.filter((a) => searchResultSlugs.has(a.slug));
    const qLower = q.toLowerCase();
    shownDb = shownDb.filter((a) => a.name.toLowerCase().includes(qLower));
  }
  const searchTotal = shownDb.length + shownCatalog.length;

  // ── Href builders (preserve other active params) ──
  const buildHref = (removeKey: string) => {
    const sp = new URLSearchParams();
    if (params.category && removeKey !== 'category') sp.set('category', params.category);
    if (params.status && removeKey !== 'status') sp.set('status', params.status);
    if (params.role && removeKey !== 'role') sp.set('role', params.role);
    if (params.industry && removeKey !== 'industry') sp.set('industry', params.industry);
    if (params.tool && removeKey !== 'tool') sp.set('tool', params.tool);
    if (params.riskLevel && removeKey !== 'riskLevel') sp.set('riskLevel', params.riskLevel);
    const qs = sp.toString();
    return `/agents${qs ? `?${qs}` : ''}`;
  };

  const buildCategoryHref = (catKey: string) => {
    const sp = new URLSearchParams();
    if (catKey !== 'all') sp.set('category', catKey);
    if (params.status && params.status !== 'all') sp.set('status', params.status);
    if (params.role) sp.set('role', params.role);
    if (params.industry) sp.set('industry', params.industry);
    if (params.tool) sp.set('tool', params.tool);
    if (params.riskLevel) sp.set('riskLevel', params.riskLevel);
    const qs = sp.toString();
    return `/agents${qs ? `?${qs}` : ''}`;
  };

  const buildStatusHref = (statusKey: string) => {
    const sp = new URLSearchParams();
    if (statusKey !== 'all') sp.set('status', statusKey);
    if (params.category && params.category !== 'all') sp.set('category', params.category);
    if (params.role) sp.set('role', params.role);
    if (params.industry) sp.set('industry', params.industry);
    if (params.tool) sp.set('tool', params.tool);
    if (params.riskLevel) sp.set('riskLevel', params.riskLevel);
    const qs = sp.toString();
    return `/agents${qs ? `?${qs}` : ''}`;
  };

  const activeFilters: { label: string; key: string }[] = [];
  if (params.category) activeFilters.push({ label: params.category, key: 'category' });
  if (params.status) activeFilters.push({ label: params.status, key: 'status' });
  if (params.role) activeFilters.push({ label: params.role, key: 'role' });
  if (params.industry) activeFilters.push({ label: params.industry, key: 'industry' });
  if (params.tool) activeFilters.push({ label: params.tool, key: 'tool' });
  if (params.riskLevel) activeFilters.push({ label: params.riskLevel, key: 'riskLevel' });

  return (
    <div className="space-y-8 reveal-section">
      <div>
        <h1 className="section-title">{t('agents.h1', lang)}</h1>
        <p className="section-subtitle">{t('agents.subtitle', lang)}</p>
      </div>

      {/* Search */}
      <div>
        <AgentSearchBox defaultValue={q} />
      </div>

      {q && (
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold text-white">{t('agents.searchResults', lang)} {q}</h2>
          <span className="text-sm text-slate-400">{t('agents.totalCount', lang)} {searchTotal} {t('agents.count', lang)}</span>
          <Link href="/agents" className="text-xs text-brand-400 hover:text-brand-300 underline ml-auto transition-colors">
            {t('agents.clearSearch', lang)}
          </Link>
        </div>
      )}

      {/* Status filter pills */}
      <div className="flex flex-wrap items-center gap-2">
        {STATUS_FILTERS.map((sf) => {
          const isActive = currentStatus === sf.key;
          return (
            <Link
              key={sf.key}
              href={buildStatusHref(sf.key)}
              className={`px-3.5 py-1.5 rounded-full text-sm transition-colors duration-200 ${
                isActive
                  ? 'text-white bg-indigo-600/60 border border-indigo-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-white/[0.06] border border-transparent'
              }`}
            >
              {t('agents.status.' + (sf.key === 'coming-soon' ? 'comingSoon' : sf.key), lang)}
            </Link>
          );
        })}
      </div>

      {/* Category filter pills */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const isActive = currentCategory === cat.key;
          return (
            <Link
              key={cat.key}
              href={buildCategoryHref(cat.key)}
              className={`px-3.5 py-1.5 rounded-full text-sm transition-colors duration-200 ${
                isActive
                  ? 'text-white bg-indigo-600/60 border border-indigo-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-white/[0.06] border border-transparent'
              }`}
            >
              {cat.zhLabel}
            </Link>
          );
        })}
      </div>

      {activeFilters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-slate-300">{t('agents.filter', lang)}</span>
          {activeFilters.map((f) => (
            <Link
              key={f.key}
              href={buildHref(f.key)}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm bg-brand-900/30 text-brand-300 border border-brand-500/20 hover:bg-brand-800/40 transition-colors"
            >
              {f.label}
              <span className="text-brand-500 hover:text-brand-300 leading-none">&times;</span>
            </Link>
          ))}
        </div>
      )}

      {searchTotal === 0 && approvedSubmissions.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-slate-300">{t('agents.noResultsUpload', lang)}</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
            {q && (
              <Link href="/agents" className="text-brand-400 hover:text-brand-300 text-sm underline">
                {t('agents.clearSearch', lang)}
              </Link>
            )}
            <Link href="/submit" className="text-brand-400 hover:text-brand-300 text-sm underline">
              {t('agents.uploadPrompt', lang)}
            </Link>
          </div>
          {activeFilters.length > 0 && (
            <Link href="/agents" className="text-brand-400 hover:text-brand-300 text-sm mt-2 inline-block underline">
              {t('agents.clearFilters', lang)}
            </Link>
          )}
        </div>
      ) : (
        <>
          <p className="text-sm text-slate-300">{t('agents.totalCount', lang)} {searchTotal} {t('agents.count', lang)}</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 card-stagger">
            {/* DB agents — rendered as Demo */}
            {shownDb.map((agent) => (
              <Link
                key={agent.id}
                href={`/agents/${agent.slug}`}
                className="card-hover relative p-5 block"
              >
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded text-xs font-semibold bg-slate-950/50 text-slate-300 border border-slate-700">
                  {t('agents.statusLabel.demo', lang)}
                </span>
                <h2 className="font-semibold text-white">{agent.name}</h2>
                <p className="text-sm text-slate-300 mt-1 line-clamp-2">{agent.tagline}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  <span className="badge-surface">{agent.role.nameZh}</span>
                  <span className="badge-surface">{agent.industry.nameZh}</span>
                  <span className="badge-risk" style={{ backgroundColor: agent.riskLevel.color }}>
                    {agent.riskLevel.code}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {agent.tools.map((at) => (
                    <span key={at.tool.id} className="text-xs text-slate-400">{at.tool.nameZh}</span>
                  ))}
                </div>
                <div className="mt-3 text-sm font-medium text-brand-300">{agent.price}</div>
              </Link>
            ))}

            {/* Catalog agents — status-aware */}
            {shownCatalog.map((agent) => {
              const badgeClass = STATUS_BADGE[agent.status] || STATUS_BADGE['coming-soon'];
              const isLinkable = agent.status === 'ready' || agent.status === 'demo';

              const card = (
                <div className="card-hover relative p-5 block">
                  <span className={`absolute top-3 right-3 px-2 py-0.5 rounded text-xs font-semibold ${badgeClass}`}>
                    {agent.status === 'ready' ? t('agents.statusLabel.ready', lang) : agent.status === 'coming-soon' ? t('agents.statusLabel.comingSoon', lang) : agent.status === 'blocked' ? t('agents.statusLabel.blocked', lang) : ''}
                  </span>
                  <h2 className="font-semibold text-white">{agent.nameZh}</h2>
                  <p className="text-xs text-slate-400 mt-0.5">{agent.nameEn}</p>
                  <p className="text-sm text-slate-300 mt-2 line-clamp-2">{agent.descriptionZh}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    <span className="badge-surface">
                      {CATEGORIES.find((c) => c.key === agent.category)?.zhLabel || agent.category}
                    </span>
                    <span className="badge-risk" style={{ backgroundColor: RISK_BG[agent.riskLevel] || '#166534' }}>
                      {agent.riskLevel}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {agent.compatibleTools.map((t) => (
                      <span key={t} className="text-xs text-slate-500">{t}</span>
                    ))}
                  </div>
                  {(() => { const r = getAgentRating(agent.slug); return r ? (
                    <div className="flex items-center gap-3 mt-3 pt-3 border-t border-white/[0.04]">
                      <span className="text-xs text-indigo-400 font-semibold">{t('agents.platformScore', lang)} {r.platformScore.overall}/100</span>
                      <span className="text-xs text-slate-400">{r.userRatingAvg}/5 · {r.verifiedReviewCount} {t('agents.reviews', lang)}</span>
                    </div>
                  ) : null; })()}
                  <div className="flex flex-wrap gap-1 mt-2">
                    {agent.deliveryMethods.slice(0, 3).map((dm, i) => (
                      <span key={i} className="text-xs px-1.5 py-0.5 rounded bg-white/[0.04] text-slate-400">{dm.icon} {dm.labelZh}</span>
                    ))}
                  </div>
                </div>
              );

              if (isLinkable) {
                return (
                  <Link key={agent.slug} href={`/agents/${agent.slug}`} className="block">
                    {card}
                  </Link>
                );
              }
              return (
                <div key={agent.slug} className="opacity-70 cursor-not-allowed">
                  {card}
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Approved User Submissions */}
      {approvedSubmissions.length > 0 && (
        <section className="mt-12">
          <div className="mb-6">
            <span className="section-eyebrow">{t('agents.userSubmitted', lang)}</span>
            <h2 className="text-xl font-bold text-white tracking-[-0.02em] mt-2">
              {t('agents.userSubmitted.title', lang)}
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              {t('agents.userSubmitted.desc', lang)}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {approvedSubmissions.map((sub) => {
              let manifestTitle = sub.title;
              try {
                const m = JSON.parse(sub.manifestJson);
                if (m.name) manifestTitle = m.name;
              } catch {
                // fallback to submission title
              }

              const riskColor = RISK_COLORS[sub.riskLevel] || '#64748b';

              return (
                <Link
                  key={sub.id}
                  href={`/admin/submissions/${sub.id}`}
                  className="card-hover relative p-5 block"
                >
                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded text-xs font-semibold bg-emerald-950/50 text-emerald-300 border border-emerald-700">
                      {t('agents.userSubmitted.badge', lang)}
                    </span>
                  </div>

                  <h2 className="font-semibold text-white pr-20">{manifestTitle}</h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    by {sub.creator.name}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    <span
                      className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
                      style={{ backgroundColor: `${riskColor}18`, color: riskColor }}
                    >
                      {sub.riskLevel}
                    </span>
                    <span className="badge-surface">
                      {t('agents.status.listed', lang)}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 mt-3">
                    {t('agents.listedDate', lang)} {new Date(sub.updatedAt).toLocaleDateString('zh-CN', {
                      year: 'numeric',
                      month: '2-digit',
                      day: '2-digit',
                    })}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Agent Suites */}
      <section className="mt-16">
        <div className="mb-6">
          <span className="section-eyebrow">{t('agents.suites', lang)}</span>
          <h2 className="text-xl font-bold text-white tracking-[-0.02em] mt-2">{t('agents.suites.title', lang)}</h2>
          <p className="text-sm text-slate-300 mt-1">{t('agents.suites.desc', lang)}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="premium-card p-5 border-l-4 track-accent-ai">
            <div className="flex items-center gap-2 mb-3">
              <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
              </svg>
              <h3 className="text-sm font-semibold text-white">{t('agents.suite.aiDev', lang)}</h3>
            </div>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-indigo-400 shrink-0" />
                {t('agent.name.workorder', lang)}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-indigo-400 shrink-0" />
                {t('agent.name.commit', lang)}
              </li>
            </ul>
            <a
              href="/agents?category=ai-workflow-dev"
              className="inline-flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 mt-3 transition-colors"
            >
              {t('agents.viewAll', lang)} {t('track.aiWorkflow', lang)} &rarr;
            </a>
          </div>

          <div className="premium-card p-5 border-l-4 track-accent-docs">
            <div className="flex items-center gap-2 mb-3">
              <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
              <h3 className="text-sm font-semibold text-white">{t('agents.suite.docs', lang)}</h3>
            </div>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-emerald-400 shrink-0" />
                {t('agent.name.contract', lang)}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-emerald-400 shrink-0" />
                {t('agent.name.quote', lang)}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-emerald-400 shrink-0" />
                {t('agent.name.meeting', lang)}
              </li>
            </ul>
            <a
              href="/agents?category=docs-business"
              className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 mt-3 transition-colors"
            >
              {t('agents.viewAll', lang)} {t('track.docsBusiness', lang)} &rarr;
            </a>
          </div>

          <div className="premium-card p-5 border-l-4 track-accent-sales">
            <div className="flex items-center gap-2 mb-3">
              <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
              </svg>
              <h3 className="text-sm font-semibold text-white">{t('agents.suite.sales', lang)}</h3>
            </div>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-amber-400 shrink-0" />
                {t('agent.name.xiaohongshu', lang)}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-amber-400 shrink-0" />
                {t('agent.name.sales', lang)}
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-amber-400 shrink-0" />
                {t('agent.name.ticket', lang)}
              </li>
            </ul>
            <a
              href="/agents?category=sales-support"
              className="inline-flex items-center gap-1 text-xs text-amber-400 hover:text-amber-300 mt-3 transition-colors"
            >
              {t('agents.viewAll', lang)} {t('track.salesSupport', lang)} &rarr;
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
