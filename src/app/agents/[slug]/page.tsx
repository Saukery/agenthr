import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getCatalogAgent, type CatalogAgent } from '@/lib/agent-catalog';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const [dbAgents, catalogAgents] = await Promise.all([
    prisma.agent.findMany({ select: { slug: true } }),
    Promise.resolve(import('@/lib/agent-catalog').then((m) => m.getAllCatalogAgents())),
  ]);
  const catalogSlugs = catalogAgents.map((a: { slug: string }) => ({ slug: a.slug }));
  return [...dbAgents, ...catalogSlugs];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const agent = await prisma.agent.findUnique({
    where: { slug },
    select: { name: true, tagline: true },
  });
  if (agent) {
    return {
      title: `${agent.name} — AgentHR`,
      description: agent.tagline,
    };
  }
  const catalogAgent = getCatalogAgent(slug);
  if (catalogAgent) {
    return {
      title: `${catalogAgent.nameZh} — AgentHR`,
      description: catalogAgent.descriptionZh,
    };
  }
  return { title: 'Agent Not Found' };
}

const STATUS_BADGE: Record<string, { bg: string; text: string; border: string; label: string }> = {
  ready:       { bg: 'bg-emerald-950/50', text: 'text-emerald-300', border: 'border-emerald-700', label: '就绪' },
  demo:        { bg: 'bg-slate-950/50',   text: 'text-slate-300',   border: 'border-slate-700',  label: '演示' },
  'coming-soon': { bg: 'bg-amber-950/50',  text: 'text-amber-300',   border: 'border-amber-700',  label: '即将推出' },
  blocked:     { bg: 'bg-red-950/50',     text: 'text-red-300',     border: 'border-red-700',    label: '已禁用' },
};

const RISK_COLORS: Record<string, string> = {
  'R0': '#065f46',
  'R1': '#166534',
  'R2': '#854d0e',
  'R3': '#92400e',
  'R4': '#991b1b',
};

function CatalogDetail({ agent }: { agent: CatalogAgent }) {
  const statusStyle = STATUS_BADGE[agent.status] || STATUS_BADGE['coming-soon'];
  const riskColor = RISK_COLORS[agent.riskLevel] || '#166534';

  return (
    <div className="max-w-3xl mx-auto reveal-section">
      <Link
        href="/agents"
        className="text-sm text-slate-300 hover:text-white mb-6 inline-block"
      >
        &larr; 返回 Agent 目录
      </Link>

      <div className="card-outer">
        <div className="card-inner overflow-hidden space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-2xl font-bold text-white tracking-[-0.02em]">{agent.nameZh}</h1>
            <p className="text-sm text-slate-400 mt-0.5">{agent.nameEn}</p>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2">
            <span className="badge-surface">
              {agent.category}
            </span>
            <span className="badge-risk" style={{ backgroundColor: riskColor }}>
              {agent.riskLevel}
            </span>
            <span className={`px-2.5 py-0.5 rounded text-xs font-semibold ${statusStyle.bg} ${statusStyle.text} border ${statusStyle.border}`}>
              {statusStyle.label}
            </span>
            {agent.status === 'ready' && agent.packagePath && (
              <span className="px-2.5 py-0.5 rounded text-xs font-semibold bg-green-950/50 text-green-400 border border-green-700">
                Real Package Available
              </span>
            )}
          </div>

          {/* Real Package info */}
          {agent.status === 'ready' && agent.packagePath && (
            <div>
              <h2 className="text-sm font-semibold text-slate-200 mb-2">Package</h2>
              <div className="text-xs text-slate-400">
                Path: <code className="text-slate-300 bg-white/[0.04] px-1.5 py-0.5 rounded">{agent.packagePath}</code>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                This package is validated and ready to deploy. Download via purchase, then follow install.md to set up.
              </p>
            </div>
          )}

          {/* Description */}
          <div>
            <h2 className="text-sm font-semibold text-slate-200 mb-2">描述</h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-[65ch]">{agent.descriptionZh}</p>
          </div>

          {/* Highlights */}
          {agent.highlightsZh.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold text-slate-200 mb-2">亮点</h2>
              <ul className="space-y-2">
                {agent.highlightsZh.map((h, i) => (
                  <li key={i} className="text-sm text-slate-300 pl-4 border-l border-white/[0.08]">
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Target Users */}
          <div>
            <h2 className="text-sm font-semibold text-slate-200 mb-2">适用用户</h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-[65ch]">{agent.targetUsersZh}</p>
          </div>

          {/* Delivery Types */}
          <div>
            <h2 className="text-sm font-semibold text-slate-200 mb-2">交付方式</h2>
            <div className="flex flex-wrap gap-2">
              {agent.deliveryMethods.map((dm, i) => (
                <span key={i}
                  className="px-3 py-1 rounded text-sm bg-indigo-950/30 text-indigo-300 border border-indigo-800/40"
                >
                  {dm.icon} {dm.labelZh}
                </span>
              ))}
            </div>
          </div>

          {/* Compatible Tools */}
          <div>
            <h2 className="text-sm font-semibold text-slate-200 mb-2">兼容工具</h2>
            <div className="flex flex-wrap gap-2">
              {agent.compatibleTools.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded text-sm bg-white/[0.04] border border-white/[0.06] text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Source badge */}
          <div className="border-t border-white/[0.04] pt-4 text-xs text-slate-500">
            来源: {agent.source === 'catalog' ? 'Agent Catalog' : 'Database'}
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function AgentDetailPage({ params }: Props) {
  const { slug } = await params;
  const agent = await prisma.agent.findUnique({
    where: { slug },
    include: {
      role: true,
      industry: true,
      riskLevel: true,
      tools: { include: { tool: true } },
    },
  });

  // Found in DB — render existing detail page
  if (agent) {
    const isComingSoon = !agent.riskLevel.availableForMVP;
    const riskCode = agent.riskLevel.code;
    const highlights: string[] = JSON.parse(agent.highlights || '[]');

    const statusLabel =
      agent.status === 'active'
        ? 'Active'
        : agent.status === 'coming_soon'
          ? 'Coming Soon'
          : 'Disabled';

    return (
      <div className="max-w-3xl mx-auto reveal-section">
        <Link
          href="/agents"
          className="text-sm text-slate-300 hover:text-white mb-6 inline-block"
        >
          &larr; 返回 Agent 目录
        </Link>

        <div className="card-outer">
          <div className="card-inner overflow-hidden space-y-6">
            {isComingSoon && (
              <div className="bg-red-500/[0.04] border-b border-red-500/[0.12] -mx-6 -mt-6 mb-6 px-6 py-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl flex-shrink-0">&#x1f6a7;</span>
                  <div>
                    <h2 className="text-base font-bold text-red-300">
                      {riskCode === 'R4' ? 'Disabled — 受监管/高风险，V0.1 禁止开放' : 'Coming Soon — 涉及外部操作，V0.1 暂不开放'}
                    </h2>
                    <p className="text-sm text-red-400 mt-1">
                      {riskCode === 'R4'
                        ? '此 Agent 涉及受监管或高风险场景（R4），根据 AgentHR 安全政策，V0.1 目录 MVP 阶段禁止作为可用商品展示。未来版本需通过完整合规审查后方可开放。'
                        : '此 Agent 涉及外部 API 调用或第三方系统操作（R3），需要身份认证、操作审计和人工审批节点。V0.1 目录 MVP 阶段暂不支持此类 Agent 的部署和使用。'}
                    </p>
                    <div className="mt-3 flex items-center gap-2 text-xs text-red-400 font-medium">
                      <span className="px-2 py-0.5 rounded border border-red-500/[0.3] bg-red-500/[0.06] text-red-300">不在 V0.1 中开放使用</span>
                      <span className="px-2 py-0.5 rounded border border-red-500/[0.3] bg-red-500/[0.06] text-red-300">下载/部署/使用按钮已禁用</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div>
              <h1 className="text-2xl font-bold text-white tracking-[-0.02em]">{agent.name}</h1>
              <p className="text-slate-300 mt-1">{agent.tagline}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="badge-surface">
                {agent.role.nameZh}
              </span>
              <span className="badge-surface">
                {agent.industry.nameZh}
              </span>
              <span className="badge-risk" style={{ backgroundColor: agent.riskLevel.color }}>
                {agent.riskLevel.code} {agent.riskLevel.nameZh}
              </span>
              {agent.isRealPackageAvailable && (
                <span className="px-2.5 py-0.5 rounded text-xs font-semibold bg-green-950/50 text-green-400 border border-green-700">
                  Real Package Available
                </span>
              )}
            </div>

            {agent.isRealPackageAvailable && agent.packagePath && (
              <div className="text-xs text-slate-400">
                Package: <code className="text-slate-300 bg-white/[0.04] px-1.5 py-0.5 rounded">{agent.packagePath}</code>
              </div>
            )}

            <div>
              <h2 className="text-sm font-semibold text-slate-200 mb-2">简介</h2>
              <p className="text-sm text-slate-300 leading-relaxed max-w-[65ch]">{agent.description}</p>
            </div>

            {highlights.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold text-slate-200 mb-2">亮点</h2>
                <ul className="space-y-2">
                  {highlights.map((h, i) => (
                    <li key={i} className="text-sm text-slate-300 pl-4 border-l border-white/[0.08]">
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {agent.isRealPackageAvailable && (
              <div>
                <h2 className="text-sm font-semibold text-slate-200 mb-2">Package Contents</h2>
                <div className="text-sm text-slate-300 space-y-1">
                  {agent.packagePath && (
                    <div className="mb-2 text-xs text-slate-400">
                      Path: <code className="text-slate-300 bg-white/[0.04] px-1.5 py-0.5 rounded">{agent.packagePath}</code>
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                    <div className="text-slate-400">agent.yaml</div>
                    <div className="text-slate-400">README.md</div>
                    <div className="text-slate-400">system_prompt.md</div>
                    <div className="text-slate-400">workflow.md</div>
                    <div className="text-slate-400">install.md</div>
                    <div className="text-slate-400">risk_card.md</div>
                    <div className="text-slate-400">license.md</div>
                    <div className="text-slate-400">examples/</div>
                    <div className="text-slate-400">evals/eval_cases.json</div>
                    <div className="text-slate-400">knowledge/</div>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    This package is validated and ready to deploy. Download via purchase, then follow install.md to set up.
                  </p>
                </div>
              </div>
            )}

            <div>
              <h2 className="text-sm font-semibold text-slate-200 mb-2">适用场景</h2>
              <p className="text-sm text-slate-300 leading-relaxed max-w-[65ch] whitespace-pre-wrap">
                {agent.useCases}
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-200 mb-2">工具</h2>
              <div className="flex flex-wrap gap-2">
                {agent.tools.length > 0 ? (
                  agent.tools.map((at) => (
                    <span
                      key={at.tool.id}
                      className="px-3 py-1 rounded text-sm bg-white/[0.04] border border-white/[0.06] text-slate-300"
                    >
                      {at.tool.nameZh}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-slate-400">无</span>
                )}
              </div>
            </div>

            {/* API Section */}
            <div className="border-t border-white/[0.04] pt-6">
              <h2 className="text-sm font-semibold text-slate-200 mb-3">API</h2>
              {riskCode === 'R0' || riskCode === 'R1' || riskCode === 'R2' ? (
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/[0.1] text-green-400 border border-green-500/[0.2]">API Callable</span>
                  <a href="/developers/docs" className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors">View API docs &rarr;</a>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-red-500/[0.1] text-red-400 border border-red-500/[0.2]">API Blocked</span>
                  <span className="text-sm text-slate-400">Not callable in V0.4</span>
                </div>
              )}
            </div>

            <div className="border-t border-white/[0.04] pt-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-slate-400">价格</span>
                <p className="text-slate-200">{agent.price}</p>
              </div>
              <div>
                <span className="text-slate-400">状态</span>
                <p className="text-slate-200">{statusLabel}</p>
              </div>
              <div>
                <span className="text-slate-400">创建时间</span>
                <p className="text-slate-200">
                  {agent.createdAt.toLocaleDateString('zh-CN')}
                </p>
              </div>
              <div>
                <span className="text-slate-400">更新时间</span>
                <p className="text-slate-200">
                  {agent.updatedAt.toLocaleDateString('zh-CN')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Not found in DB — check catalog
  const catalogAgent = getCatalogAgent(slug);
  if (catalogAgent) {
    return <CatalogDetail agent={catalogAgent} />;
  }

  // Not found in either
  notFound();
}
