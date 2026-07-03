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

            {/* Contact Email */}
            <div className="card-outer">
              <div className="card-inner p-5 text-center space-y-3">
                <div>
                  <p className="text-sm text-slate-200 font-medium">
                    {lang === 'zh' ? '商务咨询 / 试用申请' : 'Business Inquiries / Trial Request'}
                  </p>
                  <a
                    href="mailto:saukery@gmail.com?subject=AgentHR%20%E8%AF%95%E7%94%A8%E7%94%B3%E8%AF%B7"
                    className="text-lg font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    saukery@gmail.com
                  </a>
                </div>
                <a
                  href="mailto:saukery@gmail.com?subject=AgentHR%20%E8%AF%95%E7%94%A8%E7%94%B3%E8%AF%B7"
                  className="btn-primary inline-flex"
                >
                  {lang === 'zh' ? '发送试用申请邮件 →' : 'Send Trial Request Email →'}
                </a>
                <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                  {lang === 'zh'
                    ? '建议在邮件中说明：公司/团队名称、想评估的 Agent 类型、使用场景、预计试用人数。'
                    : 'Suggested email content: company/team name, Agent types to evaluate, use case, estimated trial users.'}
                </p>
              </div>
            </div>

            {/* Security Notice */}
            <div className="card-outer border-red-700/20">
              <div className="card-inner border-l-2 border-red-500/20 p-4">
                <p className="text-xs text-slate-400 leading-relaxed">
                  {lang === 'zh'
                    ? '⚠️ 安全提示：请勿通过邮件发送真实客户数据、密钥、合同原件、身份证件、财务凭证或其他敏感信息。当前为 AgentHR Commercial Demo v0.1，试用开通采用人工确认。'
                    : '⚠️ Security: Do not send real customer data, keys, original contracts, ID documents, financial records, or other sensitive information via email. This is AgentHR Commercial Demo v0.1. Trial access is provisioned manually.'}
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
