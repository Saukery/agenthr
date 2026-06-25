import Link from 'next/link';
import { cookies } from 'next/headers';
import { t, type Lang } from '@/lib/i18n';

interface FaqItem {
  q: string;
  a: string;
}

export default function FaqPage() {
  const lang = (cookies().get('lang')?.value as Lang) || 'zh';

  const faqs: FaqItem[] = Array.from({ length: 20 }, (_, i) => ({
    q: t(`faq.q${i + 1}` as const, lang),
    a: t(`faq.a${i + 1}` as const, lang),
  }));

  return (
    <div className="max-w-4xl mx-auto space-y-8">

      {/* Header */}
      <section className="reveal-section">
        <Link
          href="/docs"
          className="text-sm text-slate-400 hover:text-white mb-4 inline-block transition-colors"
        >
          &larr; {t('faq.backToDocs', lang)}
        </Link>
        <div>
          <span className="section-eyebrow">{t('faq.eyebrow', lang)}</span>
          <h1 className="section-title">{t('faq.title', lang)}</h1>
          <p className="section-subtitle">
            {t('faq.subtitle', lang)}
          </p>
        </div>
      </section>

      {/* FAQ Items */}
      <section className="reveal-section">
        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="card-outer card-reveal group open:border-indigo-500/20 transition-colors"
              style={{ animationDelay: `${i * 0.03}s` }}
            >
              <summary className="card-inner cursor-pointer list-none">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-white font-medium text-sm leading-relaxed group-open:text-indigo-300 transition-colors">
                    {faq.q}
                  </span>
                  <svg
                    className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5 group-open:rotate-180 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </div>
                <div className="mt-3 text-sm text-slate-300 leading-relaxed hidden group-open:block">
                  {faq.a}
                </div>
              </summary>
            </details>
          ))}
        </div>
      </section>

      {/* Bottom Nav */}
      <section className="reveal-section">
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
          <Link href="/help" className="hover:text-white transition-colors">{t('faq.helpCenter', lang)}</Link>
          <span className="text-white/[0.06]">/</span>
          <Link href="/docs" className="hover:text-white transition-colors">{t('faq.docsCenter', lang)}</Link>
          <span className="text-white/[0.06]">/</span>
          <Link href="/docs/ai-agent-instructions" className="hover:text-white transition-colors">{t('faq.aiAgentInstructions', lang)}</Link>
        </div>
      </section>

    </div>
  );
}
