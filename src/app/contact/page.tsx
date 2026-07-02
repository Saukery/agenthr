import type { Metadata } from 'next';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { t, type Lang } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Contact — AgentHR',
  description: 'Apply for trial or contact the AgentHR team.',
};

export default function ContactPage() {
  const lang = (cookies().get('lang')?.value as Lang) || 'zh';

  return (
    <div className="max-w-3xl mx-auto space-y-10 reveal-section">
      {/* Header */}
      <section className="text-center pt-8">
        <span className="section-eyebrow">{t('contact.eyebrow', lang)}</span>
        <h1 className="section-title text-4xl md:text-5xl">
          {t('contact.title', lang)}
        </h1>
        <p className="section-subtitle mx-auto text-lg">
          {t('contact.subtitle', lang)}
        </p>
      </section>

      {/* Demo Notice */}
      <section>
        <div className="card-outer border-amber-700/30">
          <div className="card-inner border-l-2 border-amber-500/20 p-5">
            <div className="flex items-start gap-3">
              <span className="text-xl flex-shrink-0">&#x1f6a7;</span>
              <div>
                <h3 className="text-sm font-semibold text-amber-300">
                  {t('contact.demoBannerTitle', lang)}
                </h3>
                <ul className="text-xs text-slate-400 mt-2 space-y-1 list-disc list-inside">
                  <li>{t('contact.demoItem1', lang)}</li>
                  <li>{t('contact.demoItem2', lang)}</li>
                  <li>{t('contact.demoItem3', lang)}</li>
                  <li>{t('contact.demoItem4', lang)}</li>
                  <li>{t('contact.demoItem5', lang)}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trial Application */}
      <section>
        <div className="card-outer">
          <div className="card-inner p-6 space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-white">
                {t('contact.trialTitle', lang)}
              </h2>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                {t('contact.trialDesc', lang)}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="premium-card p-4">
                <h3 className="text-sm font-semibold text-white">
                  {t('contact.trialCard1Title', lang)}
                </h3>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  {t('contact.trialCard1Desc', lang)}
                </p>
              </div>
              <div className="premium-card p-4">
                <h3 className="text-sm font-semibold text-white">
                  {t('contact.trialCard2Title', lang)}
                </h3>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  {t('contact.trialCard2Desc', lang)}
                </p>
              </div>
              <div className="premium-card p-4">
                <h3 className="text-sm font-semibold text-white">
                  {t('contact.trialCard3Title', lang)}
                </h3>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  {t('contact.trialCard3Desc', lang)}
                </p>
              </div>
              <div className="premium-card p-4">
                <h3 className="text-sm font-semibold text-white">
                  {t('contact.trialCard4Title', lang)}
                </h3>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                  {t('contact.trialCard4Desc', lang)}
                </p>
              </div>
            </div>

            <div className="card-outer border-slate-700/30">
              <div className="card-inner p-4 text-center">
                <p className="text-sm text-slate-300">
                  {t('contact.channelPlaceholder', lang)}
                </p>
                <p className="text-xs text-amber-400/80 mt-1.5">
                  ⚠️ CONTACT_CHANNEL_REQUIRED
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Available Now */}
      <section>
        <div className="card-outer">
          <div className="card-inner p-5 space-y-4">
            <h2 className="text-base font-semibold text-white">
              {t('contact.availableTitle', lang)}
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <Link href="/agents" className="premium-card p-4 block">
                <h3 className="text-sm font-semibold text-white">{t('contact.availableAgents', lang)}</h3>
                <p className="text-xs text-slate-400 mt-1">{t('contact.availableAgentsDesc', lang)}</p>
              </Link>
              <Link href="/developers" className="premium-card p-4 block">
                <h3 className="text-sm font-semibold text-white">{t('contact.availableDev', lang)}</h3>
                <p className="text-xs text-slate-400 mt-1">{t('contact.availableDevDesc', lang)}</p>
              </Link>
              <Link href="/pricing" className="premium-card p-4 block">
                <h3 className="text-sm font-semibold text-white">{t('contact.availablePricing', lang)}</h3>
                <p className="text-xs text-slate-400 mt-1">{t('contact.availablePricingDesc', lang)}</p>
              </Link>
              <Link href="/docs" className="premium-card p-4 block">
                <h3 className="text-sm font-semibold text-white">{t('contact.availableDocs', lang)}</h3>
                <p className="text-xs text-slate-400 mt-1">{t('contact.availableDocsDesc', lang)}</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="text-center pb-8">
        <Link href="/agents" className="btn-primary">
          {t('contact.browseAgents', lang)}
        </Link>
      </section>
    </div>
  );
}
