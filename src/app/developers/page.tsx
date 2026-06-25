import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { t, type Lang } from '@/lib/i18n';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '开发者平台 — AgentHR',
  description: '智能体 API 调用。通过 API、Skill 或 MCP 连接 AgentHR。',
};

export default async function DevelopersPage() {
  const lang = (cookies().get('lang')?.value as Lang) || 'zh';

  const INTEGRATIONS = [
    {
      title: 'REST API',
      icon: (
        <svg className="w-8 h-8 text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
        </svg>
      ),
      description: t('dev.intREST', lang),
      href: '/developers/docs',
    },
    {
      title: 'AgentHR Skill',
      icon: (
        <svg className="w-8 h-8 text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
        </svg>
      ),
      description: t('dev.intSkill', lang),
      href: '/developers/docs',
    },
    {
      title: 'MCP Connector',
      icon: (
        <svg className="w-8 h-8 text-indigo-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.46-2.607a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 006.364 6.364l1.757-1.757" />
        </svg>
      ),
      description: t('dev.intMCP', lang),
      href: '/developers/docs',
    },
  ];

  // Fetch stats from DB
  const [developerCount, agentRunCount, agentCount] = await Promise.all([
    prisma.developerAccount.count(),
    prisma.agentRun.count(),
    prisma.agent.count({ where: { riskLevel: { availableForMVP: true } } }),
  ]);

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      {/* Hero */}
      <section className="reveal-section text-center pt-8">
        <span className="section-eyebrow">{t('dev.eyebrow', lang)}</span>
        <h1 className="section-title text-4xl md:text-5xl">
          {t('dev.title', lang)}
        </h1>
        <p className="section-subtitle mx-auto text-lg">
          {t('dev.heroSubtitle', lang)}
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <Link href="/developers/docs" className="btn-primary">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8.688c0-.864.933-1.405 1.683-.977l7.108 4.062a1.125 1.125 0 010 1.954l-7.108 4.062A1.125 1.125 0 013 16.812V8.688zM12.75 8.688c0-.864.933-1.405 1.683-.977l7.108 4.062a1.125 1.125 0 010 1.954l-7.108 4.062a1.125 1.125 0 01-1.683-.977V8.688z" />
            </svg>
            {t('dev.viewDocs', lang)}
          </Link>
          <Link href="/developers/api-keys" className="btn-ghost">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
            </svg>
            {t('dev.apiKeyBtn', lang)}
          </Link>
          <Link href="/developers/usage" className="btn-ghost">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
            </svg>
            {t('dev.usageBtn', lang)}
          </Link>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="reveal-section">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="card-outer">
            <div className="card-inner text-center">
              <p className="text-3xl font-bold text-white">{developerCount}</p>
              <p className="text-sm text-slate-400 mt-1">{t('dev.statsDevelopers', lang)}</p>
            </div>
          </div>
          <div className="card-outer">
            <div className="card-inner text-center">
              <p className="text-3xl font-bold text-white">{agentRunCount}</p>
              <p className="text-sm text-slate-400 mt-1">{t('dev.statsTotalCalls', lang)}</p>
            </div>
          </div>
          <div className="card-outer">
            <div className="card-inner text-center">
              <p className="text-3xl font-bold text-white">{agentCount}</p>
              <p className="text-sm text-slate-400 mt-1">{t('dev.statsAvailableAgents', lang)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Cards */}
      <section className="reveal-section">
        <h2 className="text-xl font-bold text-white mb-6 tracking-[-0.01em]">{t('dev.integrations', lang)}</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {INTEGRATIONS.map((item) => (
            <Link key={item.title} href={item.href} className="premium-card p-5 block">
              <div className="h-full flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/[0.08] border border-indigo-500/[0.12] flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed flex-1">{item.description}</p>
                <span className="text-sm text-indigo-400 font-medium mt-4 inline-flex items-center gap-1">
                  {t('dev.viewDocs', lang)}
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* API 调用流程 */}
      <section className="reveal-section">
        <h2 className="text-xl font-bold text-white mb-6 tracking-[-0.01em]">{t('dev.apiWorkflow', lang)}</h2>
        <div className="grid md:grid-cols-4 gap-3">
          <div className="premium-card p-5 text-center">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center mx-auto mb-3 text-sm font-bold">1</div>
            <h3 className="text-sm font-semibold text-white">{t('dev.step1Title', lang)}</h3>
            <p className="text-xs text-slate-400 mt-1">{t('dev.step1Desc', lang)}</p>
          </div>
          <div className="flex items-center justify-center text-slate-600 hidden md:flex">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </div>
          <div className="premium-card p-5 text-center">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center mx-auto mb-3 text-sm font-bold">2</div>
            <h3 className="text-sm font-semibold text-white">{t('dev.step2Title', lang)}</h3>
            <p className="text-xs text-slate-400 mt-1">{t('dev.step2Desc', lang)}</p>
          </div>
          <div className="flex items-center justify-center text-slate-600 hidden md:flex">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </div>
          <div className="premium-card p-5 text-center">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center mx-auto mb-3 text-sm font-bold">3</div>
            <h3 className="text-sm font-semibold text-white">{t('dev.step3Title', lang)}</h3>
            <p className="text-xs text-slate-400 mt-1">{t('dev.step3Desc', lang)}</p>
          </div>
          <div className="flex items-center justify-center text-slate-600 hidden md:flex">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </div>
          <div className="premium-card p-5 text-center">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center mx-auto mb-3 text-sm font-bold">4</div>
            <h3 className="text-sm font-semibold text-white">{t('dev.step4Title', lang)}</h3>
            <p className="text-xs text-slate-400 mt-1">{t('dev.step4Desc', lang)}</p>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="reveal-section">
        <div className="glass-panel p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">{t('dev.quickLinks', lang)}</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <Link href="/developers/api-keys" className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.07] transition-colors">
              <svg className="w-5 h-5 text-indigo-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
              </svg>
              <span className="text-sm text-slate-200 font-medium">{t('dev.manageKeys', lang)}</span>
            </Link>
            <Link href="/developers/usage" className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.07] transition-colors">
              <svg className="w-5 h-5 text-indigo-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75z" />
              </svg>
              <span className="text-sm text-slate-200 font-medium">{t('dev.viewUsage', lang)}</span>
            </Link>
            <Link href="/developers/docs" className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.07] transition-colors">
              <svg className="w-5 h-5 text-indigo-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
              <span className="text-sm text-slate-200 font-medium">{t('dev.apiDocs', lang)}</span>
            </Link>
            <Link href="/agents" className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.07] transition-colors">
              <svg className="w-5 h-5 text-indigo-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
              </svg>
              <span className="text-sm text-slate-200 font-medium">{t('dev.browseAgents', lang)}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Mock Runtime Notice */}
      <section className="reveal-section">
        <div className="card-outer">
          <div className="card-inner border-l-2 border-indigo-500/20">
            <div className="flex items-start gap-3">
              <span className="text-xl flex-shrink-0 mt-0.5">&#x26A0;&#xFE0F;</span>
              <div>
                <h3 className="text-sm font-semibold text-slate-200">{t('dev.mockNoticeTitle', lang)}</h3>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  {t('dev.mockNoticeDesc', lang)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
