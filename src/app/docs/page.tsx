import Link from 'next/link';
import { cookies } from 'next/headers';
import { t, type Lang } from '@/lib/i18n';

interface DocCategory {
  title: string;
  desc: string;
  links: { label: string; href: string }[];
}

export default function DocsIndexPage() {
  const lang = (cookies().get('lang')?.value as Lang) || 'zh';

  const categories: DocCategory[] = [
    {
      title: t('docs.category.gettingStarted.title', lang),
      desc: t('docs.category.gettingStarted.desc', lang),
      links: [
        { label: t('docs.link.whatIsAgentHR', lang), href: '/docs/what-is-agenthr' },
        { label: t('docs.link.quickstart', lang), href: '/docs/quickstart' },
        { label: t('docs.link.packageSpec', lang), href: '/docs/package-spec' },
        { label: t('docs.link.glossary', lang), href: '/docs/glossary' },
      ],
    },
    {
      title: t('docs.category.uploadAgent.title', lang),
      desc: t('docs.category.uploadAgent.desc', lang),
      links: [
        { label: t('docs.link.uploadGuide', lang), href: '/submit/guide' },
        { label: t('docs.link.agentYamlRef', lang), href: '/docs/agent-yaml-ref' },
        { label: t('docs.link.skillSpec', lang), href: '/docs/skill-spec' },
        { label: t('docs.link.riskLevels', lang), href: '/docs/risk-levels' },
        { label: t('docs.link.reviewCriteria', lang), href: '/docs/review-criteria' },
      ],
    },
    {
      title: t('docs.category.developer.title', lang),
      desc: t('docs.category.developer.desc', lang),
      links: [
        { label: t('docs.link.apiOverview', lang), href: '/developers' },
        { label: t('docs.link.apiKeyMgmt', lang), href: '/developers/api-keys' },
        { label: t('docs.link.mcpGuide', lang), href: '/docs/mcp-integration' },
        { label: t('docs.link.cliTools', lang), href: '/docs/cli-tools' },
        { label: t('docs.link.webhooks', lang), href: '/docs/webhooks' },
      ],
    },
    {
      title: t('docs.category.trustSafety.title', lang),
      desc: t('docs.category.trustSafety.desc', lang),
      links: [
        { label: t('docs.link.securityOverview', lang), href: '/docs/security-overview' },
        { label: t('docs.link.dataPrivacy', lang), href: '/docs/data-privacy' },
        { label: t('docs.link.riskLevelSystem', lang), href: '/docs/risk-level-system' },
        { label: t('docs.link.reportVulnerability', lang), href: '/docs/report-vulnerability' },
      ],
    },
    {
      title: t('docs.category.faq.title', lang),
      desc: t('docs.category.faq.desc', lang),
      links: [
        { label: t('docs.link.viewAllFaq', lang), href: '/docs/faq' },
        { label: t('docs.link.aiAgentInstructions', lang), href: '/docs/ai-agent-instructions' },
        { label: t('docs.link.helpCenter', lang), href: '/help' },
      ],
    },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Header */}
      <section className="reveal-section">
        <span className="section-eyebrow">{t('docs.eyebrow', lang)}</span>
        <h1 className="section-title">{t('docs.title', lang)}</h1>
        <p className="section-subtitle">
          {t('docs.subtitle', lang)}
        </p>
      </section>

      {/* Categories */}
      <section className="reveal-section">
        <div className="grid md:grid-cols-2 gap-4 card-stagger">
          {categories.map((cat) => (
            <div key={cat.title} className="card-outer card-reveal">
              <div className="card-inner">
                <h2 className="text-white font-semibold text-base mb-1">{cat.title}</h2>
                <p className="text-sm text-slate-400 mb-4">{cat.desc}</p>
                <ul className="space-y-1.5">
                  {cat.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1.5"
                      >
                        <span className="text-indigo-500/60">&rarr;</span>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Nav */}
      <section className="reveal-section">
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
          <Link href="/help" className="hover:text-white transition-colors">{t('docs.helpCenter', lang)}</Link>
          <span className="text-white/[0.06]">/</span>
          <Link href="/submit/guide" className="hover:text-white transition-colors">{t('docs.uploadGuide', lang)}</Link>
          <span className="text-white/[0.06]">/</span>
          <Link href="/docs/faq" className="hover:text-white transition-colors">{t('docs.faqLink', lang)}</Link>
        </div>
      </section>

    </div>
  );
}
