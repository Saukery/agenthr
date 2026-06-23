import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { CATEGORIES, AGENT_CATEGORY_MAP } from '@/lib/agent-categories';
import { getAllCatalogAgents } from '@/lib/agent-catalog';

interface Props {
  searchParams: Promise<{
    category?: string;
    role?: string;
    industry?: string;
    tool?: string;
    riskLevel?: string;
    status?: string;
  }>;
}

const STATUS_FILTERS: { key: string; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'ready', label: '就绪' },
  { key: 'demo', label: '演示' },
  { key: 'coming-soon', label: '即将推出' },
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

export default async function AgentsPage({ searchParams }: Props) {
  const params = await searchParams;
  const currentStatus = params.status || 'all';
  const currentCategory = params.category || 'all';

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
        <h1 className="section-title">Agent 目录</h1>
        <p className="section-subtitle">浏览并筛选 AI 数字员工模板</p>
      </div>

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
              {sf.label}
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
              {cat.enLabel}
            </Link>
          );
        })}
      </div>

      {activeFilters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-slate-300">筛选:</span>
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

      {totalCount === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-slate-300">没有找到匹配的 Agent。</p>
          {activeFilters.length > 0 && (
            <Link href="/agents" className="text-brand-400 hover:text-brand-300 text-sm mt-2 inline-block underline">
              清除所有筛选
            </Link>
          )}
        </div>
      ) : (
        <>
          <p className="text-sm text-slate-300">共 {totalCount} 个 Agent</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 card-stagger">
            {/* DB agents — rendered as Demo */}
            {shownDb.map((agent) => (
              <Link
                key={agent.id}
                href={`/agents/${agent.slug}`}
                className="card-hover relative p-5 block"
              >
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded text-xs font-semibold bg-slate-950/50 text-slate-300 border border-slate-700">
                  演示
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
                    {agent.status === 'ready' ? '就绪' : agent.status === 'coming-soon' ? '即将推出' : agent.status === 'blocked' ? '已禁用' : ''}
                  </span>
                  <h2 className="font-semibold text-white">{agent.nameZh}</h2>
                  <p className="text-xs text-slate-400 mt-0.5">{agent.nameEn}</p>
                  <p className="text-sm text-slate-300 mt-2 line-clamp-2">{agent.descriptionZh}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    <span className="badge-surface">
                      {CATEGORIES.find((c) => c.key === agent.category)?.enLabel || agent.category}
                    </span>
                    <span className="badge-risk" style={{ backgroundColor: RISK_BG[agent.riskLevel] || '#166534' }}>
                      {agent.riskLevel}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {agent.compatibleTools.map((t) => (
                      <span key={t} className="text-xs text-slate-400">{t}</span>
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
    </div>
  );
}
