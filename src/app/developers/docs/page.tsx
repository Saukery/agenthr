import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'API 文档 — AgentHR 开发者平台',
  description: 'AgentHR 智能体 API 调用的 REST API 文档。',
};

const DOC_SECTIONS = [
  {
    title: '认证',
    content: `
      <p>所有 API 请求需要在 <code>Authorization</code> 头中携带 mock API key。</p>
      <pre class="bg-white/[0.04] border border-white/[0.08] rounded-lg p-4 overflow-x-auto text-sm font-mono text-slate-300 mb-4">Authorization: Bearer aghr_mock_&lt;your-key&gt;</pre>
      <p>Demo runtime key（无需 seed，始终可用）：</p>
      <pre class="bg-white/[0.04] border border-green-500/10 rounded-lg p-4 overflow-x-auto text-sm font-mono text-green-300 mb-4">Authorization: Bearer aghr_mock_demo_key</pre>
      <p>Mock API key 可在 <a href="/developers/api-keys" class="text-indigo-400 hover:text-indigo-300 underline">API 密钥</a> 页面获取。当前所有调用均返回 mock 数据。</p>
      <p>缺少有效 <code>Bearer</code> token 的请求将返回 <code>401 未授权</code> 响应。</p>
    `,
  },
  {
    title: '搜索 Agent',
    content: `
      <p>搜索可用 Agent。当前仅 R0-R2 Agent 可被调用。</p>
      <pre class="bg-white/[0.04] border border-white/[0.08] rounded-lg p-4 overflow-x-auto text-sm font-mono text-slate-300 mb-4">GET /api/v1/agents/search?q=data&role=data-analyst&industry=finance&page=1&limit=20</pre>
      <h3>查询参数</h3>
      <table>
        <thead>
          <tr><th>参数</th><th>类型</th><th>说明</th></tr>
        </thead>
        <tbody>
          <tr><td><code>q</code></td><td>string</td><td>搜索关键词（匹配名称、描述）</td></tr>
          <tr><td><code>role</code></td><td>string</td><td>角色 slug 筛选</td></tr>
          <tr><td><code>industry</code></td><td>string</td><td>行业 slug 筛选</td></tr>
          <tr><td><code>riskLevel</code></td><td>string</td><td>风险等级 slug 筛选</td></tr>
          <tr><td><code>page</code></td><td>number</td><td>页码（默认: 1）</td></tr>
          <tr><td><code>limit</code></td><td>number</td><td>每页结果数（默认: 20, 最大: 50）</td></tr>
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
    title: '获取 Agent 详情',
    content: `
      <p>通过 slug 获取单个 Agent 的详细信息。</p>
      <pre class="bg-white/[0.04] border border-white/[0.08] rounded-lg p-4 overflow-x-auto text-sm font-mono text-slate-300 mb-4">GET /api/v1/agents/:slug</pre>
      <p>R3/R4 Agent 返回 <code>callable: false</code> 并附带 <code>blockedReason</code> 字段。</p>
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
    title: '调用 Agent',
    content: `
      <p>执行模拟 Agent 运行。R3/R4 Agent 已被禁用，返回 403。</p>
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
    title: '查询运行状态',
    content: `
      <p>获取模拟 Agent 运行的状态和结果。</p>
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
    title: '用量与计费',
    content: `
      <p>获取模拟用量和计费信息。</p>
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
      <p>使用 AgentHR SDK 以编程方式集成运行时。</p>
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
          &larr; 返回开发者平台
        </Link>
        <span className="section-eyebrow">开发者平台</span>
        <h1 className="section-title">API 文档</h1>
        <p className="section-subtitle">
          AgentHR 智能体 API 调用参考文档。V0.4 中所有端点为 mock 模式。
        </p>
      </section>

      {/* Table of Contents */}
      <section className="reveal-section">
        <div className="card-outer">
          <div className="card-inner">
            <h2 className="text-sm font-semibold text-slate-200 mb-3">目录</h2>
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
                  所有 API 端点返回 mock 或数据库派生数据。不执行真实 LLM。
                  所有响应中包含 <code className="text-xs">X-AgentHR-Mock: true</code> 头。
                  此为开发预览版，用于集成测试和原型验证。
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
              <p className="text-xs text-slate-400 uppercase tracking-[0.08em] mb-1">基础 URL（开发环境）</p>
              <code className="text-sm font-mono text-slate-200">http://localhost:3100</code>
            </div>
            <Link href="/developers/api-keys" className="btn-ghost text-xs px-3 py-1.5">
              获取 API 密钥
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
