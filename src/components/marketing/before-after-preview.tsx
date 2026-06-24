export function BeforeAfterPreview() {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="premium-card p-5 opacity-60">
        <div className="text-xs text-slate-500 uppercase tracking-[0.05em] mb-3">Before / 输入</div>
        <div className="text-sm text-slate-400 leading-relaxed space-y-1">
          <p className="text-slate-300 font-medium">会议记录 2026-06-20</p>
          <p>讨论了Q3预算、供应商选择和交付排期。王工说需要对比三家报价。李经理提到合同里的验收条款不够清楚，需要法务再看一下。陈总要求下周五之前定下来。大家还讨论了新办公室装修进度...</p>
        </div>
      </div>
      <div className="premium-card premium-glow p-5 border-l-4 border-emerald-500/40">
        <div className="text-xs text-emerald-400 uppercase tracking-[0.05em] mb-3">After / 结构化输出</div>
        <div className="text-sm space-y-2">
          <div className="flex items-start gap-2"><span className="text-amber-400 font-bold shrink-0">P1</span><span className="text-slate-300">对比三家供应商报价 — 负责人：王工 — 截止：周三</span></div>
          <div className="flex items-start gap-2"><span className="text-amber-400 font-bold shrink-0">P1</span><span className="text-slate-300">合同验收条款送法务审查 — 负责人：李经理 — 截止：周四</span></div>
          <div className="flex items-start gap-2"><span className="text-slate-500 font-bold shrink-0">P2</span><span className="text-slate-400">Q3 预算方案定稿 — 负责人：陈总 — 截止：下周五</span></div>
          <div className="text-xs text-slate-500 mt-2 pt-2 border-t border-white/[0.04]">输出格式：结构化任务清单 · 可导入 Jira/Linear · API 可调用</div>
        </div>
      </div>
    </div>
  );
}
