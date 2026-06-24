interface AgentApiAccessProps {
  slug: string;
  endpoint: string;
}

export function AgentApiAccess({ slug }: AgentApiAccessProps) {
  const curlExample =
    'curl -X POST "https://api.agenthr.ai/v1/agents/' +
    slug +
    '/runs" \\\n' +
    '  -H "Authorization: Bearer aghr_mock_xxx" \\\n' +
    '  -H "Content-Type: application/json" \\\n' +
    '  -d \'{"input": "你的输入内容"}\'';

  const responseExample =
    '{\n' +
    '  "runId": "run_' +
    slug +
    '_xxx",\n' +
    '  "status": "completed",\n' +
    '  "output": {\n' +
    '    "result": "Agent 执行结果"\n' +
    '  },\n' +
    '  "usage": {\n' +
    '    "promptTokens": 512,\n' +
    '    "completionTokens": 384\n' +
    '  }\n' +
    '}';

  return (
    <div className="command-panel space-y-5">
      <h3 className="text-base font-semibold text-white">API 调用</h3>

      <div className="section-divider" />

      {/* Endpoint */}
      <div>
        <span className="text-xs text-slate-500 uppercase tracking-[0.08em] font-medium">
          Endpoint
        </span>
        <div className="mt-1 px-3.5 py-2 bg-white/[0.04] border border-white/[0.06] rounded-xl text-sm font-mono text-slate-300 break-all">
          POST /api/v1/agents/{slug}/runs
        </div>
      </div>

      {/* Auth */}
      <div>
        <span className="text-xs text-slate-500 uppercase tracking-[0.08em] font-medium">
          认证
        </span>
        <div className="mt-1 px-3.5 py-2 bg-white/[0.04] border border-white/[0.06] rounded-xl text-sm font-mono text-slate-300 break-all">
          Authorization: Bearer aghr_mock_xxx
        </div>
      </div>

      {/* Curl Example */}
      <div>
        <span className="text-xs text-slate-500 uppercase tracking-[0.08em] font-medium">
          示例请求
        </span>
        <pre className="mt-1 px-3.5 py-3 bg-[#0a0b12] border border-white/[0.06] rounded-xl text-xs font-mono text-slate-400 leading-relaxed overflow-x-auto whitespace-pre">
          {curlExample}
        </pre>
      </div>

      {/* Response Example */}
      <div>
        <span className="text-xs text-slate-500 uppercase tracking-[0.08em] font-medium">
          示例响应
        </span>
        <pre className="mt-1 px-3.5 py-3 bg-[#0a0b12] border border-white/[0.06] rounded-xl text-xs font-mono text-slate-400 leading-relaxed overflow-x-auto whitespace-pre">
          {responseExample}
        </pre>
      </div>

      {/* Notice */}
      <div className="px-3.5 py-2.5 rounded-xl bg-amber-950/20 border border-amber-800/30 text-xs text-amber-300 leading-relaxed">
        当前为 Mock Runtime，不调用真实 LLM。
      </div>

      {/* Docs Link */}
      <a
        href="/developers/docs"
        className="inline-flex items-center gap-1.5 text-sm text-indigo-400 hover:text-indigo-300 transition-colors font-medium"
      >
        查看开发者文档 &rarr;
      </a>
    </div>
  );
}
