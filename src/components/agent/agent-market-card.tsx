import { type CatalogAgent } from '@/lib/agent-catalog';
import { type AgentRating } from '@/lib/agent-ratings';
import { CATEGORIES } from '@/lib/agent-categories';

interface AgentMarketCardProps {
  agent: CatalogAgent;
  rating?: AgentRating;
  lang?: 'zh' | 'en';
}

const STATUS_STYLE: Record<string, { bg: string; text: string; border: string; label: string }> = {
  ready:       { bg: 'bg-emerald-950/50', text: 'text-emerald-300', border: 'border-emerald-700', label: '就绪' },
  demo:        { bg: 'bg-slate-950/50',   text: 'text-slate-300',   border: 'border-slate-700',  label: '演示' },
  'coming-soon': { bg: 'bg-amber-950/50',  text: 'text-amber-300',   border: 'border-amber-700',  label: '即将推出' },
  blocked:     { bg: 'bg-red-950/50',     text: 'text-red-300',     border: 'border-red-700',    label: '已禁用' },
};

const CATEGORY_ACCENT: Record<string, string> = {
  'ai-workflow-dev':  'track-accent-ai',
  'docs-business':    'track-accent-docs',
  'content-ecommerce': 'track-accent-content',
  'sales-support':    'track-accent-sales',
  'industry-vertical': 'track-accent-industry',
};

const RISK_BG: Record<string, string> = {
  R0: '#065f46',
  R1: '#166534',
  R2: '#854d0e',
  R3: '#92400e',
  R4: '#991b1b',
};

function roundHalf(n: number): number {
  return Math.round(n);
}

export function AgentMarketCard({ agent, rating, lang = 'zh' }: AgentMarketCardProps) {
  const name = lang === 'zh' ? agent.nameZh : agent.nameEn;
  const description = lang === 'zh' ? agent.descriptionZh : agent.descriptionEn;
  const notJustChatbot = lang === 'zh' ? agent.notJustChatbotZh : agent.notJustChatbotEn;
  const statusStyle = STATUS_STYLE[agent.status] || STATUS_STYLE['coming-soon'];
  const accentClass = CATEGORY_ACCENT[agent.category] || '';
  const riskColor = RISK_BG[agent.riskLevel] || '#166534';
  const categoryLabel = CATEGORIES.find((c) => c.key === agent.category)?.zhLabel || agent.category;
  const isLinkable = agent.status === 'ready' || agent.status === 'demo';

  const roundedRating = rating ? roundHalf(rating.userRatingAvg) : 0;

  function renderStars(count: number) {
    const stars: string[] = [];
    for (let i = 0; i < 5; i++) {
      stars.push(i < count ? '★' : '☆');
    }
    return stars.join('');
  }

  const cardBody = (
    <div
      className={
        'premium-card p-5 border-l-2 space-y-4' +
        (accentClass ? ' ' + accentClass : '') +
        (!isLinkable ? ' opacity-70' : '')
      }
    >
      {/* Status + badges */}
      <div className="flex justify-between items-start">
        <div className="flex flex-wrap gap-1.5">
          <span className="badge-surface">{categoryLabel}</span>
          <span className="badge-risk" style={{ backgroundColor: riskColor }}>
            {agent.riskLevel}
          </span>
        </div>
        <span
          className={
            'px-2 py-0.5 rounded text-xs font-semibold ' +
            statusStyle.bg + ' ' + statusStyle.text + ' border ' + statusStyle.border
          }
        >
          {statusStyle.label}
        </span>
      </div>

      {/* Name + Description */}
      <div>
        <h3 className="text-lg font-bold text-white tracking-[-0.01em] leading-snug">{name}</h3>
        <p className="text-sm text-slate-300 mt-1.5 line-clamp-2 leading-relaxed">{description}</p>
      </div>

      {/* Platform score + User rating */}
      {rating ? (
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span
              className="score-ring"
              style={{ '--score': rating.platformScore.overall } as React.CSSProperties}
              data-score={rating.platformScore.overall}
            />
            <span className="text-xs text-slate-400 leading-tight max-w-[3.5rem]">平台评分</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-amber-400 text-sm">{renderStars(roundedRating)}</span>
            <span className="text-sm font-semibold text-white tabular-nums">{rating.userRatingAvg}</span>
            <span className="text-xs text-slate-500">/ 5</span>
            <span className="text-xs text-slate-400 ml-1">
              {'('}{rating.verifiedReviewCount} 条已验证{')'}
            </span>
          </div>
        </div>
      ) : null}

      {/* Delivery methods */}
      {agent.deliveryMethods.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {agent.deliveryMethods.map((dm, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs bg-white/[0.04] border border-white/[0.06] text-slate-300"
            >
              {dm.icon} {dm.labelZh}
            </span>
          ))}
        </div>
      ) : null}

      {/* notJustChatbot summary */}
      <p className="text-xs text-slate-400 leading-relaxed line-clamp-1">{notJustChatbot}</p>

      {/* CTA */}
      <div className="pt-1">
        <span className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
          查看详情 &rarr;
        </span>
      </div>
    </div>
  );

  if (isLinkable) {
    return (
      <a href={'/agents/' + agent.slug} className="block">
        {cardBody}
      </a>
    );
  }

  return <div className="cursor-not-allowed">{cardBody}</div>;
}
