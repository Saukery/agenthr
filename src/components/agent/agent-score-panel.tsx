import { type AgentRating } from '@/lib/agent-ratings';

interface AgentScorePanelProps {
  rating: AgentRating;
}

interface DimensionDef {
  key: keyof AgentRating['platformScore']['breakdown'];
  labelZh: string;
  labelEn: string;
}

const DIMENSIONS: DimensionDef[] = [
  { key: 'taskClarity',     labelZh: '任务清晰度', labelEn: 'Task Clarity' },
  { key: 'outputStability', labelZh: '输出稳定性', labelEn: 'Output Stability' },
  { key: 'safetyBoundary',  labelZh: '安全边界',   labelEn: 'Safety Boundary' },
  { key: 'integrationEase', labelZh: '集成便捷性', labelEn: 'Integration Ease' },
  { key: 'reuseValue',      labelZh: '复用价值',   labelEn: 'Reuse Value' },
];

export function AgentScorePanel({ rating }: AgentScorePanelProps) {
  const { platformScore } = rating;

  return (
    <div className="premium-card p-6 space-y-5">
      {/* Header with overall score ring */}
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-white">平台评分</h3>
        <div className="flex items-center gap-3">
          <div className="stat-ring-bg rounded-full p-1">
            <span
              className="score-ring"
              style={{ '--score': platformScore.overall } as React.CSSProperties}
              data-score={platformScore.overall}
            />
          </div>
        </div>
      </div>

      <div className="section-divider" />

      {/* Five dimension bars */}
      <div className="space-y-4">
        {DIMENSIONS.map((dim) => {
          const value = platformScore.breakdown[dim.key];
          return (
            <div key={dim.key} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-300">{dim.labelZh}</span>
                <span className="text-white font-semibold tabular-nums">
                  {value}<span className="text-slate-500 font-normal">/100</span>
                </span>
              </div>
              <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{
                    width: value + '%',
                    background: 'linear-gradient(90deg, #6366f1, #818cf8)',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* User rating summary */}
      <div className="section-divider" />
      <div className="flex items-center justify-between text-sm">
        <span className="text-slate-400">用户评分</span>
        <div className="flex items-center gap-2">
          <span className="text-amber-400 text-sm">
            {Array.from({ length: 5 }, (_, i) =>
              i < Math.round(rating.userRatingAvg) ? '★' : '☆'
            ).join('')}
          </span>
          <span className="text-white font-semibold tabular-nums">{rating.userRatingAvg}</span>
          <span className="text-slate-500">/ 5</span>
          <span className="text-slate-400 ml-1">
            ({rating.verifiedReviewCount} 条已验证评价)
          </span>
        </div>
      </div>
    </div>
  );
}
