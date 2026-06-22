import { prisma } from '@/lib/prisma';
import Link from 'next/link';

interface Props {
  searchParams: Promise<{
    role?: string;
    industry?: string;
    tool?: string;
    riskLevel?: string;
  }>;
}

export default async function AgentsPage({ searchParams }: Props) {
  const params = await searchParams;

  const agents = await prisma.agent.findMany({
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

  // Build remove-filter links
  const buildHref = (removeKey: string) => {
    const sp = new URLSearchParams();
    if (params.role && removeKey !== 'role') sp.set('role', params.role);
    if (params.industry && removeKey !== 'industry') sp.set('industry', params.industry);
    if (params.tool && removeKey !== 'tool') sp.set('tool', params.tool);
    if (params.riskLevel && removeKey !== 'riskLevel') sp.set('riskLevel', params.riskLevel);
    const qs = sp.toString();
    return `/agents${qs ? `?${qs}` : ''}`;
  };

  const activeFilters: { label: string; key: string }[] = [];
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

      {agents.length === 0 ? (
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
          <p className="text-sm text-slate-300">共 {agents.length} 个 Agent</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 card-stagger">
            {agents.map((agent) => {
              const isComingSoon = !agent.riskLevel.availableForMVP;
              return (
                <Link
                  key={agent.id}
                  href={`/agents/${agent.slug}`}
                  className="card-hover relative p-5 block"
                >
                  {isComingSoon && (
                    <span className={`absolute top-3 right-3 px-2 py-0.5 rounded text-xs font-semibold ${agent.riskLevel.code === 'R4' ? 'bg-red-950/50 text-red-300 border border-red-800' : 'bg-amber-950/50 text-amber-300 border border-amber-800'}`}>
                      {agent.riskLevel.code === 'R4' ? 'Disabled' : 'Coming Soon'}
                    </span>
                  )}
                  <h2 className="font-semibold text-white">{agent.name}</h2>
                  <p className="text-sm text-slate-300 mt-1 line-clamp-2">{agent.tagline}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    <span className="badge-surface">
                      {agent.role.nameZh}
                    </span>
                    <span className="badge-surface">
                      {agent.industry.nameZh}
                    </span>
                    <span className="badge-risk" style={{ backgroundColor: agent.riskLevel.color }}>
                      {agent.riskLevel.code}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {agent.tools.map((at) => (
                      <span key={at.tool.id} className="text-xs text-slate-400">
                        {at.tool.nameZh}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3 text-sm font-medium text-brand-300">{agent.price}</div>
                </Link>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
