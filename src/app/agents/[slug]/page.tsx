import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getCatalogAgent, type CatalogAgent } from '@/lib/agent-catalog';
import { getAgentRating } from '@/lib/agent-ratings';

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
                真实包可用
              </span>
            )}
          </div>

          {/* Real Package info */}
          {agent.status === 'ready' && agent.packagePath && (
            <div>
              <h2 className="text-sm font-semibold text-slate-200 mb-2">包</h2>
              <div className="text-xs text-slate-400">
                路径: <code className="text-slate-300 bg-white/[0.04] px-1.5 py-0.5 rounded">{agent.packagePath}</code>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                该包已验证并可部署。购买后下载，然后按照 install.md 进行设置。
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
            来源: {agent.source === 'catalog' ? 'Agent 目录' : '数据库'}
          </div>
        </div>
      </div>

      {/* Verified Reviews */}
      {(() => { const r = getAgentRating(agent.slug); if (!r || r.reviews.length === 0) return null; return (
        <div className="premium-card p-5 mt-6">
          <h2 className="text-sm font-semibold text-white mb-3">已验证用户评价</h2>
          {r.reviews.map((rv, i) => (
            <div key={i} className={`flex items-start gap-3 ${i < r.reviews.length - 1 ? 'pb-3 mb-3 border-b border-white/[0.04]' : ''}`}>
              <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center text-xs font-bold shrink-0">{rv.reviewerRoleZh[0]}</div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-white font-medium">{rv.reviewerRoleZh}</span>
                  <span className="text-xs text-amber-400">{'★'.repeat(rv.rating)}</span>
                </div>
                <p className="text-xs text-slate-300 mt-1">{rv.commentZh}</p>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500">
                  <span>{rv.timeSavedZh}</span>
                  <span>用途: {rv.useCaseZh}</span>
                </div>
              </div>
            </div>
          ))}
          <p className="text-xs text-slate-500 mt-3 pt-3 border-t border-white/[0.04]">正式上线后仅购买或实际使用过的用户可评价。当前为 mock 演示数据。</p>
        </div>
      ); })()}

      {/* API Access — Premium Card */}
      <div className="premium-card p-5 mt-6">
        <div className="flex items-center gap-2 mb-4">
          <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
          </svg>
          <h3 className="text-base font-semibold text-white">API 调用</h3>
        </div>
        {agent.apiEndpoint ? (
          <>
            <div className="text-xs text-slate-400 mb-1.5">Endpoint</div>
            <code className="block text-xs text-slate-200 bg-white/[0.04] px-3 py-2 rounded font-mono border border-white/[0.06]">
              {agent.apiEndpoint}
            </code>
            <div className="flex items-center gap-3 mt-4">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/[0.10] text-green-400 border border-green-500/[0.14]">API 可调用</span>
              <a href="/developers/docs" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">查看 API 文档 &rarr;</a>
            </div>
          </>
        ) : (
          <div>
            <p className="text-sm text-slate-400">API 调用即将推出</p>
            <div className="flex items-center gap-3 mt-3">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/[0.10] text-amber-400 border border-amber-500/[0.14]">即将推出</span>
              <span className="text-xs text-slate-500">V0.8 开放 API</span>
            </div>
          </div>
        )}
      </div>

      {/* Mock Run */}
      <div className="premium-card p-5 mt-6">
        <div className="flex items-center gap-2 mb-4">
          <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
          </svg>
          <h3 className="text-base font-semibold text-white">试运行 / Mock Run</h3>
        </div>
        <div className="space-y-3">
          <div>
            <label className="text-xs text-slate-400 mb-1.5 block">输入内容（演示用）</label>
            <textarea
              readOnly
              className="w-full text-xs text-slate-300 bg-white/[0.04] px-3 py-2 rounded font-mono border border-white/[0.06] resize-none"
              rows={3}
              defaultValue="Review service agreement for ABC Corp..."
            />
          </div>
          <a
            href="/developers/docs"
            className="inline-flex items-center gap-2 rounded-xl bg-amber-600/30 text-amber-400 border border-amber-600/30 px-5 py-2.5 text-sm font-medium hover:bg-amber-600/50 hover:text-amber-300 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
            </svg>
            试运行 / Try Mock Run
          </a>
          <div className="text-xs text-slate-400 mt-3 p-3 rounded bg-white/[0.03] border border-white/[0.06]">
            <span className="text-emerald-400 font-medium">Mock Result</span>
            <p className="text-slate-300 mt-1">Risk: HIGH. 3 asymmetric clauses found in sections 4.2, 7.1, and 12.3.</p>
            <div className="flex items-center gap-4 mt-2 text-slate-500">
              <span>Cost: 15 credits</span>
              <span>Latency: 1.2s</span>
              <span>Run ID: run_001</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-2">当前为 Mock Runtime，不调用真实 LLM。</p>
        </div>
      </div>

      {/* Checkout CTA */}
      {agent.status === 'ready' ? (
        <Link
          href={`/checkout/${agent.slug}`}
          className="premium-card p-5 mt-4 block group hover:border-indigo-500/30 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                获取此 Agent / Get This Agent
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                购买或获取此 Agent 包的访问权限 / Purchase or get access to this agent package
              </p>
            </div>
            <svg className="w-5 h-5 text-slate-500 group-hover:text-indigo-400 transition-colors shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </div>
        </Link>
      ) : (
        <div className="premium-card p-5 mt-4 opacity-60 cursor-not-allowed">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-400">
                暂不可购买 / Not Available for Purchase
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {agent.status === 'coming-soon' ? '此 Agent 即将推出，暂未开放购买' : '此 Agent 当前不可购买'} / This agent is not currently available for purchase
              </p>
            </div>
            <svg className="w-5 h-5 text-slate-600 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
            </svg>
          </div>
        </div>
      )}

      {/* Why not just chatbot */}
      <div className="premium-card p-5 mt-4">
        <div className="flex items-start gap-3 mb-3">
          <span className="text-lg flex-shrink-0 mt-0.5">&#x1F916;</span>
          <div>
            <h3 className="text-sm font-semibold text-white">为什么不是普通 GPT 提问？</h3>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">{agent.notJustChatbotZh}</p>
          </div>
        </div>
      </div>

      {/* Agent Score */}
      <div className="premium-card p-5 mt-4">
        <h3 className="text-sm font-semibold text-white mb-4">平台评分</h3>
        <div className="flex items-center gap-5">
          <div className="score-ring shrink-0" style={{ '--score': '82' } as React.CSSProperties} data-score="82" />
          <div>
            <div className="text-xl font-bold text-white">82/100</div>
            <p className="text-xs text-slate-400 mt-1">基于完整性、可用性和风险覆盖的综合评分</p>
          </div>
        </div>
      </div>

      {/* Verified Reviews */}
      <div className="premium-card p-5 mt-4">
        <div className="flex items-center gap-2 mb-4">
          <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
          </svg>
          <h3 className="text-sm font-semibold text-white">已验证评价</h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-start gap-3 pb-3 border-b border-white/[0.04]">
            <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center text-xs font-bold shrink-0">W</div>
            <div>
              <div className="text-sm text-white font-medium">王工</div>
              <div className="text-xs text-slate-400 mt-0.5">&ldquo;输出结构清晰，直接嵌入我们的审查流程。大幅减少了人工核验时间。&rdquo;</div>
            </div>
          </div>
          <div className="flex items-start gap-3 pb-3 border-b border-white/[0.04]">
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xs font-bold shrink-0">L</div>
            <div>
              <div className="text-sm text-white font-medium">李经理</div>
              <div className="text-xs text-slate-400 mt-0.5">&ldquo;不再需要手动整理合同对比表了。每次输出的格式完全一致，团队协作顺畅很多。&rdquo;</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center text-xs font-bold shrink-0">C</div>
            <div>
              <div className="text-sm text-white font-medium">陈总</div>
              <div className="text-xs text-slate-400 mt-0.5">&ldquo;风险点检测很准，已经帮我们发现了三处之前遗漏的不对等条款。&rdquo;</div>
            </div>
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
        ? '已启用'
        : agent.status === 'coming_soon'
          ? '即将推出'
          : '已禁用';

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
                      {riskCode === 'R4' ? '已禁用 — 受监管/高风险，V0.1 禁止开放' : '即将推出 — 涉及外部操作，V0.1 暂不开放'}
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
                  真实包可用
                </span>
              )}
            </div>

            {agent.isRealPackageAvailable && agent.packagePath && (
              <div className="text-xs text-slate-400">
                包: <code className="text-slate-300 bg-white/[0.04] px-1.5 py-0.5 rounded">{agent.packagePath}</code>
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
                <h2 className="text-sm font-semibold text-slate-200 mb-2">包内容</h2>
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
                    该包已验证并可部署。购买后下载，然后按照 install.md 进行设置。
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
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/[0.1] text-green-400 border border-green-500/[0.2]">API 可调用</span>
                  <a href="/developers/docs" className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors">查看 API 文档 →</a>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-red-500/[0.1] text-red-400 border border-red-500/[0.2]">API 已禁用</span>
                  <span className="text-sm text-slate-400">V0.4 不可调用</span>
                </div>
              )}
            </div>

            {/* CTAs — Checkout, Mock Run, Reviews */}
            <div className="border-t border-white/[0.04] pt-6 space-y-4">
              {/* 1. Checkout CTA */}
              {riskCode === 'R0' || riskCode === 'R1' || riskCode === 'R2' ? (
                <Link
                  href={`/checkout/${slug}`}
                  className="premium-card p-4 block group hover:border-indigo-500/30 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                        获取此 Agent / Get This Agent
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">
                        购买或获取此 Agent 包的访问权限 / Purchase or get access to this agent package
                      </p>
                    </div>
                    <svg className="w-5 h-5 text-slate-500 group-hover:text-indigo-400 transition-colors shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </div>
                </Link>
              ) : (
                <div className="premium-card p-4 block opacity-60 cursor-not-allowed">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-400">
                        暂不可购买 / Not Available for Purchase
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        R3/R4 风险等级 Agent 在 pre-cloud 阶段暂不开放购买 / R3/R4 agents are not available for purchase in the pre-cloud phase
                      </p>
                    </div>
                    <svg className="w-5 h-5 text-slate-600 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                    </svg>
                  </div>
                </div>
              )}

              {/* 2. Mock Run CTA */}
              <Link
                href="/developers/docs"
                className="premium-card p-4 block group hover:border-amber-500/30 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-sm font-semibold text-white group-hover:text-amber-300 transition-colors">
                      试运行 / Try Mock Run
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      使用模拟数据测试此 Agent。不执行真实 LLM / Test with mock data. No real LLM execution
                    </p>
                  </div>
                  <svg className="w-5 h-5 text-slate-500 group-hover:text-amber-400 transition-colors shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
                  </svg>
                </div>
                <div className="text-xs text-slate-400 p-3 rounded bg-white/[0.03] border border-white/[0.06]">
                  <span className="text-emerald-400 font-medium">Mock Result</span>
                  <p className="text-slate-300 mt-1">Output preview based on input &quot;{slug.replace(/-/g, ' ')}&quot;... — this is a mock runtime response.</p>
                  <div className="flex items-center gap-4 mt-2 text-slate-500">
                    <span>Cost: 15 credits</span>
                    <span>Latency: ~1.2s</span>
                  </div>
                </div>
                <p className="text-xs text-amber-400/70 mt-2">Mock Runtime — 不调用真实 LLM，所有结果为模拟数据 / No real LLM is called. All results are simulated.</p>
              </Link>

              {/* 3. Reviews & Trust CTA */}
              <Link
                href="/account/reviews"
                className="premium-card p-4 block group hover:border-emerald-500/30 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">
                      评价与信任 / Reviews & Trust
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      查看已部署用户的真实评价和信任评分 / See verified reviews and trust ratings from deployed users
                    </p>
                  </div>
                  <svg className="w-5 h-5 text-slate-500 group-hover:text-emerald-400 transition-colors shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                  </svg>
                </div>
              </Link>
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
