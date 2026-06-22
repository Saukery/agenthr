import { RISK_LEVELS } from '@/lib/constants';
import Link from 'next/link';

export default function RiskLevelsPage() {
  const levels = Object.values(RISK_LEVELS);

  return (
    <div className="reveal-section max-w-4xl mx-auto space-y-8">
      <div>
        <span className="section-eyebrow">Security Framework</span>
        <h1 className="section-title">风险等级体系</h1>
        <p className="section-subtitle">
          R0-R4 五级风险体系，定义 AI Agent 的操作权限与风险边界。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {levels.map((level) => (
          <div
            key={level.code}
            className={`card-outer ${!level.availableForMVP ? 'opacity-50' : ''}`}
          >
            <div className="card-inner">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <span
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg font-bold text-sm tracking-[-0.02em]"
                  style={{ backgroundColor: level.color + '18', color: level.color }}
                >
                  {level.code}
                </span>
                <div>
                  <h2 className="font-semibold text-white">{level.name}</h2>
                  <p className="text-xs text-slate-400">{level.nameZh}</p>
                </div>
              </div>
              <div className="shrink-0">
                {level.availableForMVP ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-[0.04em] bg-emerald-500/[0.08] text-emerald-400 border border-emerald-500/[0.12]">
                    MVP Ready
                  </span>
                ) : (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-[0.04em] bg-amber-500/[0.06] text-amber-500 border border-amber-500/[0.10]">
                    Coming Soon
                  </span>
                )}
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{level.description}</p>
            </div>
          </div>
        ))}
      </div>

      <Link
        href="/"
        className="inline-flex items-center text-sm text-slate-300 hover:text-slate-300 transition-colors"
      >
        <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        返回首页
      </Link>
    </div>
  );
}
