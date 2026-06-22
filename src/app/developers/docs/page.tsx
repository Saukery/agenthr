import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'API Documentation — AgentHR Developer Platform',
  description: 'REST API docs for AgentHR Agent-to-Agent Runtime.',
};

const DOC_SECTIONS = [
  {
    title: 'Authentication',
    content: `
      <p>All API requests require a mock API key sent via the <code>Authorization</code> header.</p>
      <pre class="bg-white/[0.04] border border-white/[0.08] rounded-lg p-4 overflow-x-auto text-sm font-mono text-slate-300 mb-4">Authorization: Bearer aghr_mock_&lt;your-key&gt;</pre>
      <p>Mock keys are available in the <a href="/developers/api-keys" class="text-indigo-400 hover:text-indigo-300 underline">API Keys</a> section. All keys return mock data in V0.4.</p>
      <p>Requests without a valid <code>Bearer</code> token will receive a <code>401 Unauthorized</code> response.</p>
    `,
  },
  {
    title: 'Search Agents',
    content: `
      <p>Search for available agents. Only R0-R2 agents are callable in V0.4.</p>
      <pre class="bg-white/[0.04] border border-white/[0.08] rounded-lg p-4 overflow-x-auto text-sm font-mono text-slate-300 mb-4">GET /api/v1/agents/search?q=data&role=data-analyst&industry=finance&page=1&limit=20</pre>
      <h3>Query Parameters</h3>
      <table>
        <thead>
          <tr><th>Parameter</th><th>Type</th><th>Description</th></tr>
        </thead>
        <tbody>
          <tr><td><code>q</code></td><td>string</td><td>Search query (matches name, tagline, description)</td></tr>
          <tr><td><code>role</code></td><td>string</td><td>Role slug filter</td></tr>
          <tr><td><code>industry</code></td><td>string</td><td>Industry slug filter</td></tr>
          <tr><td><code>riskLevel</code></td><td>string</td><td>Risk level slug filter</td></tr>
          <tr><td><code>page</code></td><td>number</td><td>Page number (default: 1)</td></tr>
          <tr><td><code>limit</code></td><td>number</td><td>Results per page (default: 20, max: 50)</td></tr>
        </tbody>
      </table>
      <h3>Example Response</h3>
      <pre class="bg-white/[0.04] border border-white/[0.08] rounded-lg p-4 overflow-x-auto text-sm font-mono text-slate-300 mb-4">{
  "agents": [
    {
      "slug": "data-miner",
      "name": "Data Miner",
      "tagline": "Extract and analyze data",
      "description": "...",
      "role": { "slug": "data-analyst", "name": "Data Analyst" },
      "industry": { "slug": "finance", "name": "Finance" },
      "riskLevel": { "code": "R1", "name": "Read-only", "color": "#3b82f6" },
      "tools": [{ "slug": "python", "name": "Python" }],
      "price": "Free"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 20
}</pre>
    `,
  },
  {
    title: 'Get Agent',
    content: `
      <p>Retrieve details for a single agent by its slug.</p>
      <pre class="bg-white/[0.04] border border-white/[0.08] rounded-lg p-4 overflow-x-auto text-sm font-mono text-slate-300 mb-4">GET /api/v1/agents/:slug</pre>
      <p>R3/R4 agents return <code>callable: false</code> with a <code>blockedReason</code> field.</p>
      <h3>Example Response</h3>
      <pre class="bg-white/[0.04] border border-white/[0.08] rounded-lg p-4 overflow-x-auto text-sm font-mono text-slate-300 mb-4">{
  "slug": "data-miner",
  "name": "Data Miner",
  "tagline": "Extract and analyze data",
  "description": "...",
  "riskLevel": { "code": "R1", "name": "Read-only", "color": "#3b82f6" },
  "role": { "slug": "data-analyst", "name": "Data Analyst" },
  "industry": { "slug": "finance", "name": "Finance" },
  "tools": [{ "slug": "python", "name": "Python" }],
  "price": "Free",
  "callable": true
}</pre>
    `,
  },
  {
    title: 'Call Agent',
    content: `
      <p>Execute a mock agent run. R3/R4 agents are blocked and return 403.</p>
      <pre class="bg-white/[0.04] border border-white/[0.08] rounded-lg p-4 overflow-x-auto text-sm font-mono text-slate-300 mb-4">POST /api/v1/agents/:slug/runs
Authorization: Bearer aghr_mock_xxx
Content-Type: application/json

{
  "input": "Analyze Q1 2026 sales data and summarize trends"
}</pre>
      <h3>Response (R0-R2)</h3>
      <pre class="bg-white/[0.04] border border-white/[0.08] rounded-lg p-4 overflow-x-auto text-sm font-mono text-slate-300 mb-4">{
  "runId": "run_mock_abc123def456",
  "status": "SUCCEEDED",
  "outputPreview": "Mock output for: Analyze Q1 2026 sales data...",
  "costCents": 15,
  "latencyMs": 1200
}</pre>
      <h3>Response (R3/R4 — 403)</h3>
      <pre class="bg-white/[0.04] border border-white/[0.08] rounded-lg p-4 overflow-x-auto text-sm font-mono text-slate-300 mb-4">{
  "blocked": true,
  "reason": "R3/R4 agents are not callable in V0.4",
  "riskLevel": "R3"
}</pre>
    `,
  },
  {
    title: 'Get Run Status',
    content: `
      <p>Retrieve the status and result of a mock agent run.</p>
      <pre class="bg-white/[0.04] border border-white/[0.08] rounded-lg p-4 overflow-x-auto text-sm font-mono text-slate-300 mb-4">GET /api/v1/runs/:runId</pre>
      <h3>Example Response</h3>
      <pre class="bg-white/[0.04] border border-white/[0.08] rounded-lg p-4 overflow-x-auto text-sm font-mono text-slate-300 mb-4">{
  "runId": "run_mock_abc123def456",
  "status": "SUCCEEDED",
  "agentSlug": "data-miner",
  "inputSummary": "Analyze Q1 2026 sales...",
  "outputPreview": "Mock output for: Analyze Q1 2026 sales data...",
  "costCents": 15,
  "latencyMs": 1200,
  "createdAt": "2026-06-22T10:30:00.000Z",
  "completedAt": "2026-06-22T10:30:01.200Z"
}</pre>
    `,
  },
  {
    title: 'Usage & Billing',
    content: `
      <p>Retrieve mock usage and billing information.</p>
      <pre class="bg-white/[0.04] border border-white/[0.08] rounded-lg p-4 overflow-x-auto text-sm font-mono text-slate-300 mb-4">GET /api/v1/usage
Authorization: Bearer aghr_mock_xxx</pre>
      <h3>Example Response</h3>
      <pre class="bg-white/[0.04] border border-white/[0.08] rounded-lg p-4 overflow-x-auto text-sm font-mono text-slate-300 mb-4">{
  "balanceCents": 5000,
  "currency": "CNY",
  "monthlyRuns": 100,
  "usedRuns": 23,
  "remainingRuns": 77,
  "recentLogs": [],
  "mock": true
}</pre>
    `,
  },
  {
    title: 'TypeScript SDK',
    content: `
      <p>Use the AgentHR SDK to integrate with the runtime programmatically.</p>
      <pre class="bg-white/[0.04] border border-white/[0.08] rounded-lg p-4 overflow-x-auto text-sm font-mono text-slate-300 mb-4">npm install agenthr-sdk</pre>
      <pre class="bg-white/[0.04] border border-white/[0.08] rounded-lg p-4 overflow-x-auto text-sm font-mono text-slate-300">import { AgentHR } from 'agenthr-sdk';

const client = new AgentHR({
  apiKey: 'aghr_mock_xxx',
});

// Search agents
const { agents } = await client.agents.search({
  q: 'data analysis',
  role: 'data-analyst',
});

// Call an agent
const run = await client.agents.call(agents[0].slug, {
  input: 'Analyze this dataset',
});

// Get run result
const result = await client.runs.get(run.runId);
console.log(result.outputPreview);</pre>
      <p class="mt-4"><span class="badge-surface text-[10px]">Mock SDK &mdash; Not yet published</span></p>
    `,
  },
];

export default function DocsPage() {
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
        <span className="section-eyebrow">Developer Platform</span>
        <h1 className="section-title">API Documentation</h1>
        <p className="section-subtitle">
          Reference for the AgentHR Agent-to-Agent Runtime API. All endpoints are mock in V0.4.
        </p>
      </section>

      {/* Table of Contents */}
      <section className="reveal-section">
        <div className="card-outer">
          <div className="card-inner">
            <h2 className="text-sm font-semibold text-slate-200 mb-3">Table of Contents</h2>
            <nav className="space-y-1">
              {DOC_SECTIONS.map((section) => (
                <a
                  key={section.title}
                  href={`#${section.title.toLowerCase().replace(/\s+/g, '-')}`}
                  className="block text-sm text-slate-400 hover:text-indigo-400 transition-colors py-1"
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* Doc Sections */}
      {DOC_SECTIONS.map((section) => (
        <section
          key={section.title}
          id={section.title.toLowerCase().replace(/\s+/g, '-')}
          className="reveal-section"
        >
          <div className="card-outer">
            <div className="card-inner">
              <h2 className="text-xl font-bold text-white mb-4 tracking-[-0.01em]">{section.title}</h2>
              <div
                className="doc-content"
                dangerouslySetInnerHTML={{ __html: section.content }}
              />
            </div>
          </div>
        </section>
      ))}

      {/* Mock Runtime Notice */}
      <section className="reveal-section">
        <div className="card-outer border-indigo-500/20">
          <div className="card-inner">
            <div className="flex items-start gap-3">
              <span className="text-xl flex-shrink-0 mt-0.5">&#x26A0;&#xFE0F;</span>
              <div>
                <h3 className="text-sm font-semibold text-slate-200">Mock Runtime</h3>
                <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                  All API endpoints return mock or database-derived data. No real LLM execution occurs.
                  The <code className="text-xs">X-AgentHR-Mock: true</code> header is included in all responses.
                  This is a developer preview for integration testing and prototyping.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Base URL */}
      <section className="reveal-section">
        <div className="glass-panel p-5">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-[0.08em] mb-1">Base URL (dev)</p>
              <code className="text-sm font-mono text-slate-200">http://localhost:3100</code>
            </div>
            <Link href="/developers/api-keys" className="btn-ghost text-xs px-3 py-1.5">
              Get API Key
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
