import Link from 'next/link';
import { cookies } from 'next/headers';
import { t, type Lang } from '@/lib/i18n';
import { AgentSearchBox } from '@/components/agent/agent-search-box';
import { AgentConstellation } from '@/components/marketing/agent-constellation';

export default function HomePage() {
  const lang = (cookies().get('lang')?.value as Lang) || 'zh';

  return (
    <div className="space-y-24">
      {/* Hero — split layout */}
      <section className="reveal-section pt-12 pb-8">
        <div className="relative">
          <AgentConstellation />
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left: text */}
            <div>
              <h1 className="text-5xl font-bold text-white tracking-[-0.03em] leading-[1.1]">
                {t('home.hero.title', lang)}
              </h1>
              <p className="text-lg text-slate-200 max-w-xl mt-5 leading-relaxed">
                {t('home.hero.subtitle', lang)}
              </p>
              <div className="mt-6">
                <AgentSearchBox />
              </div>
              <div className="flex flex-wrap items-center gap-3 mt-4">
                <Link href="/agents" className="btn-primary">
                  {t('home.browse', lang)}
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-black/10 text-xs">&rarr;</span>
                </Link>
                <Link href="/submit" className="btn-ghost">
                  {t('home.hero.uploadAgent', lang)}
                </Link>
                <Link href="/developers/docs" className="btn-ghost">
                  {t('home.hero.viewDevApi', lang)}
                </Link>
              </div>
              <div className="mt-3">
                <Link href="/docs/ai-agent-instructions" className="text-xs text-slate-400 hover:text-slate-300 underline underline-offset-2 transition-colors">
                  {t('home.hero.aiInstructions', lang)}
                </Link>
              </div>
            </div>

          {/* Right: command center panel */}
          <div className="command-panel">
            {/* Functional search bar */}
            <form className="flex items-center gap-2 pb-4 border-b border-white/[0.06]" action="/agents" method="GET">
              <svg className="w-4 h-4 text-slate-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
              <input type="text" name="q" placeholder={t('home.search.placeholder', lang)}
                className="flex-1 bg-transparent text-sm text-white placeholder-slate-400 outline-none border-none" />
              <button type="submit" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Enter ↵</button>
            </form>
            {/* Result */}
            <div className="mt-4">
              <div className="text-xs text-slate-500 mb-2">{t('home.search.recommended', lang)}</div>
              <div className="text-base font-semibold text-white">{t('agent.name.contract', lang)}</div>
              <div className="flex items-center gap-4 mt-4">
                <div className="score-ring shrink-0" style={{ '--score': '82' } as React.CSSProperties} data-score="82" />
                <div>
                  <div className="text-xs text-slate-400">{t('home.search.platformScore', lang)}</div>
                  <div className="text-sm font-medium text-white">82/100</div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 mt-4">
                <span className="px-2.5 py-0.5 rounded text-xs font-medium bg-indigo-500/[0.10] text-indigo-300 border border-indigo-500/[0.14]">{t('home.search.apiCall', lang)}</span>
                <span className="px-2.5 py-0.5 rounded text-xs font-medium bg-emerald-500/[0.10] text-emerald-300 border border-emerald-500/[0.14]">{t('home.search.packageDownload', lang)}</span>
              </div>
              <div className="mt-4 pt-4 border-t border-white/[0.06]">
                <div className="text-xs text-slate-500 mb-1">{t('home.search.endpoint', lang)}</div>
                <code className="block text-xs text-slate-300 bg-white/[0.04] px-3 py-2 rounded font-mono border border-white/[0.06]">
                  POST /api/v1/agents/contract-risk-summarizer/runs
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>
      </section>

      {/* Stats Section */}
      <section className="reveal-section">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { value: '58', label: t('home.stats.agents', lang) },
            { value: '10', label: t('home.stats.roles', lang) },
            { value: '10', label: t('home.stats.industries', lang) },
            { value: '8', label: t('home.stats.tools', lang) },
          ].map((s) => (
            <div key={s.label} className="card-outer card-reveal">
              <div className="card-inner text-center py-6">
                <div className="text-2xl font-bold text-white tracking-[-0.02em]">{s.value}</div>
                <div className="text-[13px] text-slate-400 mt-1">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Five Tracks */}
      <section className="reveal-section">
        <span className="section-eyebrow">{t('home.tracks', lang)}</span>
        <div className="flex items-center gap-3 mt-4">
          <h2 className="text-2xl font-bold text-white tracking-[-0.02em]">{t('home.tracks', lang)}</h2>
          <span className="px-2.5 py-0.5 rounded text-xs font-semibold bg-emerald-950/50 text-emerald-400 border border-emerald-700">
            {t('home.track.deployReady', lang)}
          </span>
        </div>
        <p className="text-slate-300 mt-2 max-w-xl leading-relaxed">
          {t('home.tracks.desc', lang)}
        </p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-6">
          <a href="/agents?category=ai-workflow-dev" className="premium-card track-accent-ai p-5 block">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/[0.08] border border-indigo-500/[0.12] flex items-center justify-center mb-3">
              <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold text-white">{t('home.track.ai.title', lang)}</h3>
            <p className="text-xs text-slate-400 mt-1">{t('home.track.ai.desc', lang)}</p>
          </a>
          <a href="/agents?category=docs-business" className="premium-card track-accent-docs p-5 block">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/[0.08] border border-emerald-500/[0.12] flex items-center justify-center mb-3">
              <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold text-white">{t('home.track.docs.title', lang)}</h3>
            <p className="text-xs text-slate-400 mt-1">{t('home.track.docs.desc', lang)}</p>
          </a>
          <a href="/agents?category=content-ecommerce" className="premium-card track-accent-content p-5 block">
            <div className="w-8 h-8 rounded-lg bg-rose-500/[0.08] border border-rose-500/[0.12] flex items-center justify-center mb-3">
              <svg className="w-4 h-4 text-rose-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold text-white">{t('home.track.content.title', lang)}</h3>
            <p className="text-xs text-slate-400 mt-1">{t('home.track.content.desc', lang)}</p>
          </a>
          <a href="/agents?category=sales-support" className="premium-card track-accent-sales p-5 block">
            <div className="w-8 h-8 rounded-lg bg-amber-500/[0.08] border border-amber-500/[0.12] flex items-center justify-center mb-3">
              <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold text-white">{t('home.track.sales.title', lang)}</h3>
            <p className="text-xs text-slate-400 mt-1">{t('home.track.sales.desc', lang)}</p>
          </a>
          <a href="/agents?category=industry-vertical" className="premium-card track-accent-industry p-5 block">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/[0.08] border border-cyan-500/[0.12] flex items-center justify-center mb-3">
              <svg className="w-4 h-4 text-cyan-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold text-white">{t('home.track.industry.title', lang)}</h3>
            <p className="text-xs text-slate-400 mt-1">{t('home.track.industry.desc', lang)}</p>
          </a>
        </div>
      </section>

      {/* No Agent Found CTA */}
      <section className="reveal-section">
        <div className="card-outer">
          <div className="card-inner text-center py-8">
            <h2 className="text-lg font-semibold text-white">{t('home.noAgent.title', lang)}</h2>
            <p className="text-sm text-slate-300 mt-2">{t('home.noAgent.desc', lang)}</p>
            <Link href="/submit" className="btn-primary mt-4 inline-flex items-center gap-1">
              {t('home.hero.uploadAgent', lang)}
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-black/10 text-xs">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Layer */}
      <section className="reveal-section">
        <span className="section-eyebrow">{t('home.trust.eyebrow', lang)}</span>
        <h2 className="text-2xl font-bold text-white tracking-[-0.02em] mt-4">{t('home.trust.title', lang)}</h2>
        <p className="text-slate-300 mt-2 max-w-xl leading-relaxed">
          {t('home.trust.desc', lang)}
        </p>
        <div className="grid md:grid-cols-4 gap-3 mt-6">
          <div className="premium-card p-5">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/[0.08] border border-indigo-500/[0.12] flex items-center justify-center mb-3">
              <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold text-white">{t('home.trust.platformScore', lang)}</h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              {t('home.trust.platformScore.desc', lang)}
            </p>
          </div>
          <div className="premium-card p-5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/[0.08] border border-emerald-500/[0.12] flex items-center justify-center mb-3">
              <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold text-white">{t('home.trust.verifiedReviews', lang)}</h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              {t('home.trust.verifiedReviews.desc', lang)}
            </p>
          </div>
          <div className="premium-card p-5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/[0.08] border border-amber-500/[0.12] flex items-center justify-center mb-3">
              <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold text-white">{t('home.trust.riskBoundaries', lang)}</h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              {t('home.trust.riskBoundaries.desc', lang)}
            </p>
          </div>
          <div className="premium-card p-5">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/[0.08] border border-cyan-500/[0.12] flex items-center justify-center mb-3">
              <svg className="w-4 h-4 text-cyan-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold text-white">{t('home.trust.apiPackage', lang)}</h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              {t('home.trust.apiPackage.desc', lang)}
            </p>
          </div>
        </div>
      </section>

      {/* Before/After Preview */}
      <section className="reveal-section">
        <span className="section-eyebrow">Preview</span>
        <h2 className="text-2xl font-bold text-white tracking-[-0.02em] mt-4">{t('home.preview.title', lang)}</h2>
        <p className="text-slate-300 mt-2 max-w-xl leading-relaxed">
          {t('home.preview.desc', lang)}
        </p>
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          {/* Before: messy input */}
          <div className="premium-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span className="text-xs font-semibold text-rose-400 uppercase tracking-wider">{t('home.preview.before', lang)}</span>
            </div>
            <div className="text-xs text-slate-400 leading-relaxed font-mono whitespace-pre-wrap">
{`合同编号：HT2024-0891
甲方：北京创新科技有限公司
乙方：上海数据服务有限公司
项目：企业级数据中台建设
金额：人民币贰佰捌拾万元整
付款：合同签订后预付30%
      验收后支付70%
交付：合同签订后90个工作日内
违约金：每逾期一日，按合同总价的
        0.1%支付`}
            </div>
          </div>
          {/* After: structured output */}
          <div className="premium-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">{t('home.preview.after', lang)}</span>
            </div>
            <div className="text-xs leading-relaxed space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-slate-500 w-16">合同编号</span>
                <span className="text-white">HT2024-0891</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-500 w-16">签约方</span>
                <span className="text-white">北京创新科技 vs 上海数据服务</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-500 w-16">金额</span>
                <span className="text-white">&#165;2,800,000.00</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-500 w-16">付款</span>
                <span className="text-white">30% 预付 / 70% 验收后付</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-500 w-16">交付</span>
                <span className="text-white">90 个工作日</span>
              </div>
              <div className="pt-2 mt-2 border-t border-amber-500/20">
                <div className="text-amber-400 font-semibold mb-1">&#9888;&#65039; 风险点</div>
                <ul className="space-y-1 text-amber-300/80">
                  <li>&#9656; 付款节点仅 2 个，验收标准未明确</li>
                  <li>&#9656; 违约金 0.1%/日，低于行业惯例 0.3%–0.5%</li>
                  <li>&#9656; 无知识产权归属条款</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MVP Notice */}
      <section className="reveal-section">
        <div className="card-outer">
          <div className="card-inner border-l-2 border-amber-500/20">
            <h2 className="text-sm font-semibold text-amber-300/80">{t('home.mvp.title', lang)}</h2>
            <ul className="mt-3 space-y-1.5 text-[13px] text-slate-300 leading-relaxed">
              <li>{t('home.mvp.item1', lang)}</li>
              <li>{t('home.mvp.item2', lang)}</li>
              <li>{t('home.mvp.item3', lang)}</li>
              <li>{t('home.mvp.item4', lang)}</li>
              <li>{t('home.mvp.item5', lang)}</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
