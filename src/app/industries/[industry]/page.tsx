import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';

interface Props {
  params: { industry: string };
}

export async function generateStaticParams() {
  const industries = await prisma.industry.findMany({ select: { slug: true } });
  return industries.map((i) => ({ industry: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const industry = await prisma.industry.findUnique({
    where: { slug: params.industry },
  });
  if (!industry) return { title: '行业未找到 — AgentHR' };
  return {
    title: `${industry.nameZh} (${industry.name}) — AgentHR`,
    description: industry.description,
  };
}

export default async function IndustryDetailPage({ params }: Props) {
  const industry = await prisma.industry.findUnique({
    where: { slug: params.industry },
    include: {
      agents: {
        include: {
          role: true,
          industry: true,
          riskLevel: true,
          tools: { include: { tool: true } },
        },
      },
    },
  });

  if (!industry) notFound();

  const { agents } = industry;

  return (
    <div className="reveal-section space-y-8">
      {/* Back link */}
      <Link
        href="/agents"
        className="inline-flex items-center text-sm text-slate-300 hover:text-white transition-colors"
      >
        <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
        返回 Agent 目录
      </Link>

      {/* Industry header */}
      <div className="glass-panel p-6">
        <div className="flex items-start gap-4">
          <div className="text-3xl">{industry.icon || '🏭'}</div>
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl font-bold text-white">
              {industry.nameZh}{' '}
              <span className="text-base font-normal text-slate-300 ml-2">{industry.name}</span>
            </h1>
            <p className="mt-2 text-slate-300">{industry.description}</p>
            <p className="mt-2 text-sm text-slate-300">
              共 {agents.length} 个 Agent
            </p>
          </div>
        </div>
      </div>

      {/* Compliance note banner */}
      {industry.complianceNote && (
        <div className="rounded-lg border border-amber-800/50 bg-amber-950/30 p-4 flex items-start gap-3">
          <span className="text-lg flex-shrink-0">⚠️</span>
          <div>
            <h3 className="text-sm font-semibold text-amber-400">合规提示</h3>
            <p className="mt-1 text-sm text-amber-300">{industry.complianceNote}</p>
          </div>
        </div>
      )}

      {/* Agent grid */}
      {agents.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-slate-300">该行业暂无 Agent</p>
        </div>
      ) : (
        <div className="card-stagger grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {agents.map((agent) => {
            const isComingSoon = !agent.riskLevel.availableForMVP;

            return (
              <Link
                key={agent.id}
                href={`/agents/${agent.slug}`}
                className="block card-hover p-5 relative"
              >
                {isComingSoon && (
                  <span className={`absolute top-3 right-3 px-2 py-0.5 rounded text-xs font-semibold ${agent.riskLevel.code === 'R4' ? 'bg-red-900/30 text-red-400 border border-red-800/50' : 'bg-amber-900/30 text-amber-400 border border-amber-800/50'}`}>
                    {agent.riskLevel.code === 'R4' ? 'Disabled' : 'Coming Soon'}
                  </span>
                )}

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-700/60 flex items-center justify-center text-lg flex-shrink-0">
                    {agent.avatarUrl || '🤖'}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-white truncate">
                      {agent.name}
                    </h3>
                    <p className="text-sm text-slate-300 line-clamp-2 mt-0.5">
                      {agent.tagline}
                    </p>
                  </div>
                </div>

                {/* Badge row */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {/* Risk badge */}
                  <span
                    className="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium"
                    style={{
                      backgroundColor: `${agent.riskLevel.color}18`,
                      color: agent.riskLevel.color,
                    }}
                  >
                    {agent.riskLevel.code}
                  </span>

                  {/* Role badge */}
                  <span className="badge-surface">
                    {agent.role.nameZh}
                  </span>
                </div>

                {/* Tools */}
                {agent.tools.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {agent.tools.map((at) => (
                      <span
                        key={at.tool.id}
                        className="inline-flex items-center gap-1 rounded-md bg-slate-700/60 px-2 py-0.5 text-xs text-slate-300 ring-1 ring-inset ring-slate-600/50"
                      >
                        {at.tool.icon || '🔧'} {at.tool.name}
                      </span>
                    ))}
                  </div>
                )}

                {/* Price */}
                <div className="mt-3 text-xs text-brand-300">
                  {agent.price}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
