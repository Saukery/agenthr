import Link from 'next/link';
import type { Metadata } from 'next';
import { CATEGORIES } from '@/lib/agent-categories';

export const metadata: Metadata = {
  title: 'Real Agent Packages — AgentHR',
  description: 'Ready-to-deploy AI agent packages across 5 product tracks. Hire AI agents for real work.',
};

// ─── Agent data ──────────────────────────────────────────────────────────
type TrackId = 'developer' | 'document' | 'content' | 'sales' | 'vertical';

interface AgentInfo {
  id: string;
  name: string;
  tagline: string;
  track: TrackId;
  trackLabel: string;
  riskLevel: { code: string; label: string; color: string };
  compatibleTools: string[];
  deliveryTypes: string[];
  trialUseCase: string;
  slug?: string;                  // mapped /agents/[slug]
  packageLink?: string;           // fallback link
}

const AGENTS: AgentInfo[] = [
  // ── Track 1: AI Workflow / Developer ─────────────────────────────
  {
    id: 'claude-code-workorder-reviewer',
    name: 'Claude Code Workorder Reviewer',
    tagline: 'Review AI coding work orders against acceptance criteria.',
    track: 'developer',
    trackLabel: 'AI Workflow / Developer',
    riskLevel: { code: 'R1', label: '低风险', color: '#166534' },
    compatibleTools: ['Claude Code', 'Cursor'],
    deliveryTypes: ['claude-code-skill', 'cursor-rule'],
    trialUseCase: 'Submit a workorder with acceptance criteria and get a structured review report with pass/fail verdict per criterion.',
    slug: 'claude-code-workorder-reviewer',
  },

  // ── Track 2: Document / Contract / Business ──────────────────────
  {
    id: 'contract-risk-summarizer',
    name: 'Contract Risk Summarizer',
    tagline: 'Extract risk clauses and obligations from business contracts.',
    track: 'document',
    trackLabel: 'Document / Contract / Business',
    riskLevel: { code: 'R1', label: '低风险', color: '#166534' },
    compatibleTools: ['Claude Code', 'MCP Server'],
    deliveryTypes: ['claude-code-skill', 'mcp-server'],
    trialUseCase: 'Paste a supplier contract and receive a risk heat-map with clause-level highlights and recommended remediation.',
    slug: 'contract-risk-summarizer',
  },
  {
    id: 'meeting-notes-action-agent',
    name: 'Meeting Notes Action Agent',
    tagline: 'Turn meeting transcripts into structured action items and decisions.',
    track: 'document',
    trackLabel: 'Document / Contract / Business',
    riskLevel: { code: 'R1', label: '低风险', color: '#166534' },
    compatibleTools: ['Claude Code', 'Dify'],
    deliveryTypes: ['claude-code-skill', 'dify-plugin'],
    trialUseCase: 'Paste a meeting transcript and get a clean output of decisions made, action items with owners, and unresolved questions.',
    packageLink: '/packages/real-agents/meeting-notes-action-agent',
  },
  {
    id: 'quote-comparison-agent',
    name: 'Quote Comparison Agent',
    tagline: 'Compare supplier quotes side-by-side and flag pricing anomalies.',
    track: 'document',
    trackLabel: 'Document / Contract / Business',
    riskLevel: { code: 'R1', label: '低风险', color: '#166534' },
    compatibleTools: ['Claude Code', 'MCP Server'],
    deliveryTypes: ['claude-code-skill', 'mcp-server'],
    trialUseCase: 'Upload two supplier quotes and get a line-item comparison with price variance alerts and total-cost-of-ownership analysis.',
    packageLink: '/packages/real-agents/quote-comparison-agent',
  },

  // ── Track 3: Content / E-commerce ────────────────────────────────
  {
    id: 'xiaohongshu-content-planner',
    name: 'Xiaohongshu Content Planner',
    tagline: 'Plan and generate Xiaohongshu-style content with trend analysis.',
    track: 'content',
    trackLabel: 'Content / E-commerce',
    riskLevel: { code: 'R0', label: '极低风险', color: '#065f46' },
    compatibleTools: ['Claude Code', 'Web Search'],
    deliveryTypes: ['claude-code-skill'],
    trialUseCase: 'Describe your product niche and get a 7-day content calendar with post outlines, keyword tags, and engagement hooks.',
    packageLink: '/packages/real-agents/xiaohongshu-content-planner',
  },

  // ── Track 4: Sales / Service / Ops ───────────────────────────────
  {
    id: 'sales-followup-agent',
    name: 'Sales Follow-up Agent',
    tagline: 'Draft personalized follow-up emails from meeting notes and CRM data.',
    track: 'sales',
    trackLabel: 'Sales / Service / Ops',
    riskLevel: { code: 'R1', label: '低风险', color: '#166534' },
    compatibleTools: ['Claude Code', 'CRM Integration'],
    deliveryTypes: ['claude-code-skill', 'cursor-rule'],
    trialUseCase: 'Paste a sales call summary and get 3 follow-up email drafts tailored to different buyer personas with suggested send timing.',
    packageLink: '/packages/real-agents/sales-followup-agent',
  },
  {
    id: 'customer-ticket-router',
    name: 'Customer Ticket Router',
    tagline: 'Classify, prioritize, and route support tickets automatically.',
    track: 'sales',
    trackLabel: 'Sales / Service / Ops',
    riskLevel: { code: 'R2', label: '中风险', color: '#854d0e' },
    compatibleTools: ['Claude Code', 'MCP Server', 'Web Search'],
    deliveryTypes: ['claude-code-skill', 'mcp-server'],
    trialUseCase: 'Submit a batch of support tickets and get a routing table with priority score, suggested team, and expected SLA category.',
    packageLink: '/packages/real-agents/customer-ticket-router',
  },

  // ── Track 5: Industry Vertical ────────────────────────────────────
  {
    id: 'construction-claim-reviewer',
    name: 'Construction Claim Reviewer',
    tagline: 'Review EOT and variation claims against contract baselines.',
    track: 'vertical',
    trackLabel: 'Industry Vertical (Construction)',
    riskLevel: { code: 'R1', label: '低风险', color: '#166534' },
    compatibleTools: ['Claude Code', 'Dify'],
    deliveryTypes: ['claude-code-skill', 'dify-plugin'],
    trialUseCase: 'Upload a contractor variation claim and get an assessment of entitlement, contractual basis, and recommended negotiation position.',
    slug: 'construction-claim-reviewer',
  },
];

const TRACKS: { id: TrackId; label: string; description: string }[] = [
  {
    id: 'developer',
    label: 'AI Workflow / Developer',
    description: 'Agents that help developers and AI engineers review, debug, and optimize code workflows.',
  },
  {
    id: 'document',
    label: 'Document / Contract / Business',
    description: 'Agents that analyze, summarize, and compare business documents, contracts, and meeting notes.',
  },
  {
    id: 'content',
    label: 'Content / E-commerce',
    description: 'Agents that plan and generate content for social media, e-commerce, and marketing campaigns.',
  },
  {
    id: 'sales',
    label: 'Sales / Service / Ops',
    description: 'Agents that automate sales follow-ups, ticket routing, and customer service workflows.',
  },
  {
    id: 'vertical',
    label: 'Industry Vertical',
    description: 'Agents purpose-built for regulated or specialized industries such as construction, healthcare, and legal.',
  },
];

// ─── Colour map by track ──────────────────────────────────────────────────
const TRACK_COLORS: Record<TrackId, { border: string; text: string; bg: string }> = {
  developer: { border: 'border-indigo-500/30', text: 'text-indigo-300', bg: 'bg-indigo-950/30' },
  document:  { border: 'border-blue-500/30',   text: 'text-blue-300',   bg: 'bg-blue-950/30' },
  content:   { border: 'border-pink-500/30',   text: 'text-pink-300',   bg: 'bg-pink-950/30' },
  sales:     { border: 'border-amber-500/30',  text: 'text-amber-300',  bg: 'bg-amber-950/30' },
  vertical:  { border: 'border-emerald-500/30',text: 'text-emerald-300',bg: 'bg-emerald-950/30' },
};

// ─── Category-to-track mapping ─────────────────────────────────────────────
const CATEGORY_TO_TRACK: Record<string, TrackId> = {
  'ai-workflow-dev': 'developer',
  'docs-business': 'document',
  'content-ecommerce': 'content',
  'sales-support': 'sales',
  'industry-vertical': 'vertical',
};

// ─── Component ────────────────────────────────────────────────────────────
export default async function RealAgentsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const currentCategory = category || 'all';
  const visibleTracks = currentCategory === 'all'
    ? TRACKS
    : TRACKS.filter((t) => t.id === CATEGORY_TO_TRACK[currentCategory]);

  return (
    <div className="space-y-20 reveal-section">

      {/* ── Header ───────────────────────────────────────────────── */}
      <div>
        <p className="section-eyebrow">Real Agent Packages</p>
        <h1 className="section-title">Hire AI Agents for Real Work</h1>
        <p className="section-subtitle">
          Production-ready agent packages across <strong>5 product tracks</strong>.
          Built, validated, and documented — ready to deploy in your environment.
        </p>
      </div>

      {/* ── Category filter pills ──────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const href = cat.key === 'all' ? '/real-agents' : `/real-agents?category=${cat.key}`;
          const isActive = currentCategory === cat.key;
          return (
            <Link key={cat.key} href={href}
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

      {/* ── Tracks ────────────────────────────────────────────────── */}
      {visibleTracks.map((track) => {
        const agents = AGENTS.filter((a) => a.track === track.id);
        const color = TRACK_COLORS[track.id];
        return (
          <section key={track.id} className="space-y-4">
            {/* Track Header */}
            <div className={`border-l-2 ${color.border} pl-4`}>
              <h2 className={`text-xl font-bold text-white tracking-[-0.02em] ${color.text}`}>
                {track.label}
              </h2>
              <p className="text-sm text-slate-400 mt-1">{track.description}</p>
            </div>

            {/* Agent Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 card-stagger">
              {agents.map((agent) => {
                const href = agent.slug
                  ? `/agents/${agent.slug}`
                  : agent.packageLink ?? '#';
                return (
                  <div key={agent.id} className="card-hover relative p-5 block">
                    {/* Badges */}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-medium ${color.bg} ${color.text} border ${color.border}`}
                      >
                        {agent.trackLabel}
                      </span>
                      <span className="px-2 py-0.5 rounded text-xs font-semibold bg-green-950/50 text-green-400 border border-green-700 shrink-0">
                        Real Package Available
                      </span>
                    </div>

                    <h3 className="font-semibold text-white text-lg">{agent.name}</h3>
                    <p className="text-sm text-slate-300 mt-1 line-clamp-2">{agent.tagline}</p>

                    {/* Risk Level */}
                    <div className="mt-3">
                      <span
                        className="badge-risk inline-block"
                        style={{ backgroundColor: agent.riskLevel.color }}
                      >
                        {agent.riskLevel.code} {agent.riskLevel.label}
                      </span>
                    </div>

                    {/* Compatible Tools */}
                    <div className="mt-3">
                      <span className="text-xs text-slate-400 block mb-1">Compatible Tools</span>
                      <div className="flex flex-wrap gap-1">
                        {agent.compatibleTools.map((t) => (
                          <span
                            key={t}
                            className="text-xs px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.06] text-slate-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Delivery Types */}
                    <div className="mt-3">
                      <span className="text-xs text-slate-400 block mb-1">Delivery Types</span>
                      <div className="flex flex-wrap gap-1">
                        {agent.deliveryTypes.map((dt) => (
                          <span
                            key={dt}
                            className="text-xs px-2 py-0.5 rounded bg-indigo-950/30 text-indigo-300 border border-indigo-800/40"
                          >
                            {dt}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Trial Use Case */}
                    <div className="mt-3">
                      <span className="text-xs text-slate-400 block mb-1">Trial Use Case</span>
                      <p className="text-xs text-slate-300 leading-relaxed">{agent.trialUseCase}</p>
                    </div>

                    {/* View Details Link */}
                    <div className="mt-4 pt-3 border-t border-white/[0.06]">
                      {href !== '#' ? (
                        <Link
                          href={href}
                          className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
                        >
                          View Details &rarr;
                        </Link>
                      ) : (
                        <span className="text-sm text-slate-500">Details coming soon</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* ── Why Five Tracks? ──────────────────────────────────────── */}
      <section className="card-outer">
        <div className="card-inner p-6">
          <h2 className="text-lg font-bold text-white tracking-[-0.02em]">Why Five Tracks?</h2>
          <div className="mt-3 space-y-2 text-sm text-slate-300 leading-relaxed">
            <p>
              Construction is not the only sector that needs AI agents. AgentHR serves real workflows
              across industries — from developers reviewing code workorders, to content teams planning
              Xiaohongshu posts, to sales ops routing customer tickets.
            </p>
            <p>
              The five tracks reflect the diversity of real-world AI adoption patterns we observe:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Developer tools</strong> — AI-assisted code review and workflow automation are the most mature adoption pattern.</li>
              <li><strong>Document &amp; business</strong> — Contract summarization, meeting actions, and quote comparison are universal office needs.</li>
              <li><strong>Content &amp; e-commerce</strong> — Social media content planning is a fast-growing AI use case, especially in China&apos;s creator economy.</li>
              <li><strong>Sales &amp; service</strong> — Follow-up automation and ticket routing save hours per week for revenue teams.</li>
              <li><strong>Industry vertical</strong> — Specialized domains like construction, healthcare, and legal need purpose-built agents with domain knowledge baked in.</li>
            </ul>
            <p className="mt-2">
              Each track follows the same quality standard: validated package format, documented risk boundaries,
              and a concrete trial use case so you can evaluate before you buy.
            </p>
          </div>
        </div>
      </section>

      {/* ── Coming Soon ───────────────────────────────────────────── */}
      <div className="card p-8">
        <h2 className="text-lg font-semibold text-white mb-2">More Agents In Development</h2>
        <p className="text-sm text-slate-300">
          AgentHR is expanding its real agent package library. The next batch — covering finance compliance,
          healthcare admin, legal review, DevOps automation, and more — is in development.
          Follow our roadmap for release timelines.
        </p>
      </div>
    </div>
  );
}
