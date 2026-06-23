import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="space-y-24">
      {/* Hero */}
      <section className="reveal-section text-center pt-12 pb-8">
        <span className="section-eyebrow">Directory MVP</span>
        <h1 className="text-5xl font-bold text-white tracking-[-0.03em] leading-[1.1] max-w-3xl mx-auto mt-4">
          AI 数字员工人才库
        </h1>
        <p className="text-lg text-slate-200 max-w-xl mx-auto mt-5 leading-relaxed">
          Hire AI agents for real work. 面向真实工作流的 AI 数字员工市场。
        </p>
        <div className="flex items-center justify-center gap-3 mt-8">
          <Link href="/agents" className="btn-primary">
            Browse Agents
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-black/10 text-xs">&rarr;</span>
          </Link>
          <Link href="/risk-levels" className="btn-ghost">
            Risk Levels
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="reveal-section">
        <span className="section-eyebrow">Overview</span>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
          {[
            { value: '58', label: 'Agent Templates' },
            { value: '10', label: 'Role Categories' },
            { value: '10', label: 'Industries' },
            { value: '8', label: 'Tool Platforms' },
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

      {/* Quick links — asymmetrical bento */}
      <section className="reveal-section">
        <span className="section-eyebrow">Explore</span>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mt-6">
          <Link href="/agents"
            className="md:col-span-2 md:row-span-2 card-hover card-reveal">
            <div className="card-inner flex flex-col justify-between h-full min-h-[200px]">
              <div className="flex-1">
                <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center mb-4">
                  <svg className="w-4 h-4 text-slate-200" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                  </svg>
                </div>
                <h2 className="text-lg font-semibold text-white">Agent Directory</h2>
                <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">按岗位、行业、工具、风险等级筛选 AI 数字员工模板</p>
              </div>
              <span className="text-xs text-slate-400 mt-4 inline-block">58 agents &rarr;</span>
            </div>
          </Link>
          <Link href="/risk-levels" className="card-hover card-reveal">
            <div className="card-inner">
              <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center mb-4">
                <svg className="w-4 h-4 text-slate-200" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
              </div>
              <h2 className="text-base font-semibold text-white">Risk Levels</h2>
              <p className="text-sm text-slate-300 mt-1.5">R0-R4 五级安全体系</p>
            </div>
          </Link>
          <Link href="/docs/package-spec" className="card-hover card-reveal">
            <div className="card-inner">
              <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center mb-4">
                <svg className="w-4 h-4 text-slate-200" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
              </div>
              <h2 className="text-base font-semibold text-white">Spec</h2>
              <p className="text-sm text-slate-300 mt-1.5">Agent Package 规范</p>
            </div>
          </Link>
          <Link href="/docs/mvp-boundary" className="card-hover card-reveal md:col-span-1">
            <div className="card-inner">
              <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center mb-4">
                <svg className="w-4 h-4 text-slate-200" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                </svg>
              </div>
              <h2 className="text-base font-semibold text-white">MVP Boundary</h2>
              <p className="text-sm text-slate-300 mt-1.5">当前版本能力与限制</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Agent-to-Agent Runtime */}
      <section className="reveal-section">
        <span className="section-eyebrow">Runtime</span>
        <h2 className="text-2xl font-bold text-white tracking-[-0.02em] mt-4">Agent-to-Agent Runtime</h2>
        <p className="text-slate-300 mt-2 max-w-xl leading-relaxed">Your AI can hire agents from AgentHR. Search, call, and orchestrate AI agents through a simple API, the AgentHR Skill, or the MCP Connector.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-6">
          <Link href="/developers/docs" className="card-hover card-reveal">
            <div className="card-inner">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/[0.08] border border-indigo-500/[0.12] flex items-center justify-center mb-4">
                <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-white">REST API</h3>
              <p className="text-sm text-slate-300 mt-1.5">Call agents via HTTP. Search, invoke, and retrieve run results programmatically.</p>
              <span className="text-xs text-indigo-400 mt-3 inline-block">View docs &rarr;</span>
            </div>
          </Link>
          <Link href="/developers/docs" className="card-hover card-reveal">
            <div className="card-inner">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/[0.08] border border-indigo-500/[0.12] flex items-center justify-center mb-4">
                <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-white">AgentHR Skill</h3>
              <p className="text-sm text-slate-300 mt-1.5">Install the AgentHR Skill for Claude Code to discover and hire agents autonomously.</p>
              <span className="text-xs text-indigo-400 mt-3 inline-block">View docs &rarr;</span>
            </div>
          </Link>
          <Link href="/developers/docs" className="card-hover card-reveal">
            <div className="card-inner">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/[0.08] border border-indigo-500/[0.12] flex items-center justify-center mb-4">
                <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.46-2.607a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 006.364 6.364l1.757-1.757" />
                </svg>
              </div>
              <h3 className="text-base font-semibold text-white">MCP Connector</h3>
              <p className="text-sm text-slate-300 mt-1.5">Add AgentHR as an MCP server. Search and call agents via the Model Context Protocol.</p>
              <span className="text-xs text-indigo-400 mt-3 inline-block">View docs &rarr;</span>
            </div>
          </Link>
        </div>
      </section>

      {/* MVP Notice */}
      <section className="reveal-section">
        <div className="card-outer">
          <div className="card-inner border-l-2 border-amber-500/20">
            <h2 className="text-sm font-semibold text-amber-300/80">MVP 说明</h2>
            <ul className="mt-3 space-y-1.5 text-[13px] text-slate-300 leading-relaxed">
              <li>本阶段为目录型 MVP，仅提供 Agent 模板的浏览和筛选功能</li>
              <li>不做真实支付、不做用户上传、不做真实 Agent 执行</li>
              <li>R3/R4 风险等级 Agent 仅作为参考展示，标注为 &ldquo;Coming Soon&rdquo;</li>
              <li>金融/医疗/法律行业页面显示合规提示</li>
              <li>所有数据为 mock 种子数据，仅供技术评估</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
