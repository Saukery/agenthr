export function HeroCommandCenter() {
  return (
    <div className="command-panel space-y-3 text-sm">
      <div className="flex items-center gap-2 text-slate-400 text-xs">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        AgentHR Runtime &middot; Demo
      </div>
      <div className="bg-white/[0.03] rounded-lg p-3 space-y-2">
        <div className="text-xs text-slate-500">SEARCH</div>
        <div className="text-white font-medium">合同风险摘要 Agent</div>
        <div className="flex gap-2 text-xs">
          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400">平台评分 82/100</span>
          <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400">用户评分 4.3/5</span>
        </div>
        <div className="flex gap-2 text-xs text-slate-400">
          <span>API 调用</span>
          <span>Package 下载</span>
        </div>
        <div className="text-xs text-slate-500 font-mono">POST /api/v1/agents/contract-risk-summarizer/runs</div>
      </div>
      <div className="text-xs text-slate-500 text-center">Mock Runtime — 不调用真实 LLM</div>
    </div>
  );
}
