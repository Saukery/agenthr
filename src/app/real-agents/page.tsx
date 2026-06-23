import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Real Agent Packages — AgentHR',
  description: 'Ready-to-deploy agent packages for production use.',
};

export default async function RealAgentsPage() {
  const agents = await prisma.agent.findMany({
    where: { isRealPackageAvailable: true, sourceType: 'REAL_PACKAGE' },
    include: {
      role: true,
      industry: true,
      riskLevel: true,
      tools: { include: { tool: true } },
    },
    orderBy: { name: 'asc' },
  });

  const packageFiles: Record<string, string[]> = {
    'claude-code-workorder-reviewer': [
      'agent.yaml', 'README.md', 'system_prompt.md', 'workflow.md',
      'install.md', 'risk_card.md', 'license.md',
      'examples/input.example.md', 'examples/output.example.md',
      'evals/eval_cases.json', 'knowledge/README.md',
    ],
    'construction-claim-reviewer': [
      'agent.yaml', 'README.md', 'system_prompt.md', 'workflow.md',
      'install.md', 'risk_card.md', 'license.md',
      'examples/input.example.md', 'examples/output.example.md',
      'evals/eval_cases.json', 'knowledge/README.md',
    ],
    'contract-risk-summarizer': [
      'agent.yaml', 'README.md', 'system_prompt.md', 'workflow.md',
      'install.md', 'risk_card.md', 'license.md',
      'examples/input.example.md', 'examples/output.example.md',
      'evals/eval_cases.json', 'knowledge/README.md',
    ],
  };

  const deliveryTypes: Record<string, string[]> = {
    'claude-code-workorder-reviewer': ['claude-code-skill', 'cursor-rule'],
    'construction-claim-reviewer': ['claude-code-skill', 'dify-plugin'],
    'contract-risk-summarizer': ['claude-code-skill', 'mcp-server'],
  };

  return (
    <div className="space-y-8 reveal-section">
      {/* Header */}
      <div>
        <p className="section-eyebrow">Real Agent Packages</p>
        <h1 className="section-title">Ready-to-Deploy Agents</h1>
        <p className="section-subtitle">
          Production-ready agent packages validated by AgentHR. Download, deploy, and run in your environment.
        </p>
      </div>

      {agents.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-slate-300">No real agent packages available yet.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 card-stagger">
          {agents.map((agent) => {
            const highlights: string[] = JSON.parse(agent.highlights || '[]');
            const slugForFiles = agent.slug === 'senior-code-reviewer'
              ? 'claude-code-workorder-reviewer'
              : agent.slug === 'contract-analyzer'
                ? 'contract-risk-summarizer'
                : agent.slug;
            const files = packageFiles[slugForFiles] || [];
            const types = deliveryTypes[slugForFiles] || [];

            return (
              <div
                key={agent.id}
                className="card-hover relative p-5 block"
              >
                {/* Real Package Badge */}
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded text-xs font-semibold bg-green-950/50 text-green-400 border border-green-700">
                  Real Package Available
                </span>

                <h2 className="font-semibold text-white text-lg">{agent.name}</h2>
                <p className="text-sm text-slate-300 mt-1 line-clamp-2">{agent.tagline}</p>

                {/* Risk Level Badge */}
                <div className="mt-3">
                  <span
                    className="badge-risk inline-block"
                    style={{ backgroundColor: agent.riskLevel.color }}
                  >
                    {agent.riskLevel.code} {agent.riskLevel.nameZh}
                  </span>
                </div>

                {/* Role */}
                <div className="mt-3">
                  <span className="text-xs text-slate-400 block mb-1">Role</span>
                  <span className="badge-surface text-xs">{agent.role.nameZh}</span>
                </div>

                {/* Compatible Tools */}
                <div className="mt-3">
                  <span className="text-xs text-slate-400 block mb-1">Compatible Tools</span>
                  <div className="flex flex-wrap gap-1">
                    {agent.tools.length > 0 ? (
                      agent.tools.map((at) => (
                        <span
                          key={at.tool.id}
                          className="text-xs px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.06] text-slate-300"
                        >
                          {at.tool.nameZh}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-400">None listed</span>
                    )}
                  </div>
                </div>

                {/* Delivery Types */}
                <div className="mt-3">
                  <span className="text-xs text-slate-400 block mb-1">Delivery Types</span>
                  <div className="flex flex-wrap gap-1">
                    {types.length > 0 ? (
                      types.map((dt) => (
                        <span
                          key={dt}
                          className="text-xs px-2 py-0.5 rounded bg-indigo-950/30 text-indigo-300 border border-indigo-800/40"
                        >
                          {dt}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-400">None</span>
                    )}
                  </div>
                </div>

                {/* Highlights */}
                {highlights.length > 0 && (
                  <div className="mt-3">
                    <span className="text-xs text-slate-400 block mb-1">Capabilities</span>
                    <ul className="text-xs text-slate-300 space-y-0.5">
                      {highlights.slice(0, 4).map((h, i) => (
                        <li key={i} className="pl-3 border-l border-white/[0.08]">{h}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Package Files */}
                {files.length > 0 && (
                  <div className="mt-3">
                    <span className="text-xs text-slate-400 block mb-1">Package Contents</span>
                    <div className="text-xs text-slate-500 space-y-0.5">
                      {files.slice(0, 6).map((f) => (
                        <div key={f} className="truncate">{f}</div>
                      ))}
                      {files.length > 6 && (
                        <div className="text-indigo-400">+{files.length - 6} more files</div>
                      )}
                    </div>
                  </div>
                )}

                {/* View Details Link */}
                <div className="mt-4 pt-3 border-t border-white/[0.06]">
                  <Link
                    href={`/agents/${agent.slug}`}
                    className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    View Details &rarr;
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Coming Soon */}
      <div className="card p-8 mt-8">
        <h2 className="text-lg font-semibold text-white mb-2">More Real Agent Packages Coming</h2>
        <p className="text-sm text-slate-300">
          AgentHR is expanding its real agent package library. The next 12 packages — covering finance compliance,
          healthcare admin, legal review, DevOps automation, customer support, and more — are in development.
          Follow our roadmap for release timelines.
        </p>
      </div>
    </div>
  );
}
