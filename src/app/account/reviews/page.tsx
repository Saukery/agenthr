import Link from 'next/link';
import { cookies } from 'next/headers';
import { t, type Lang } from '@/lib/i18n';

export default function AccountReviewsPage() {
  const lang = (cookies().get('lang')?.value as Lang) || 'zh';
  const reviewDimensions = [
    { nameZh: '准确性', nameEn: 'Accuracy', descZh: 'Agent 输出结果是否准确可靠', descEn: 'Whether agent output is accurate and reliable' },
    { nameZh: '可用性', nameEn: 'Usability', descZh: 'Agent 是否易于集成和使用', descEn: 'Whether the agent is easy to integrate and use' },
    { nameZh: '文档质量', nameEn: 'Documentation', descZh: 'README、agent.yaml 等文档是否清晰完整', descEn: 'Whether docs are clear and complete' },
    { nameZh: '性能', nameEn: 'Performance', descZh: '响应速度和资源消耗是否合理', descEn: 'Whether response speed and resource usage are reasonable' },
    { nameZh: '安全性', nameEn: 'Security', descZh: '数据处理和权限管理是否安全', descEn: 'Whether data handling and permissions are secure' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">

      {/* Header */}
      <section className="reveal-section">
        <Link
          href="/account"
          className="text-sm text-slate-400 hover:text-white mb-4 inline-block transition-colors"
        >
          &larr; {t('account.backToAccount', lang)}
        </Link>
        <div>
          <span className="section-eyebrow">{t('account.demoBanner', lang)}</span>
          <h1 className="section-title">{t('account.reviewsTitle', lang)}</h1>
          <p className="section-subtitle">{t('account.reviewsSubtitle', lang)}</p>
        </div>
      </section>

      {/* Placeholder */}
      <section className="reveal-section">
        <div className="card-outer">
          <div className="card-inner py-16 text-center">
            <svg className="w-12 h-12 text-slate-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
            </svg>
            <p className="text-slate-400 text-sm max-w-md mx-auto">
              {t('account.noReviews', lang)}
            </p>
          </div>
        </div>
      </section>

      {/* Review Dimensions */}
      <section className="reveal-section">
        <h2 className="text-lg font-semibold text-white mb-4">{t('account.reviewDimensions', lang)}</h2>
        <div className="grid md:grid-cols-2 gap-3 card-stagger">
          {reviewDimensions.map((d) => (
            <div key={d.nameEn} className="card-outer card-reveal">
              <div className="card-inner">
                <div className="flex items-center gap-2 mb-1">
                  <span className="badge-brand">{lang === 'zh' ? d.nameZh : d.nameEn}</span>
                </div>
                <p className="text-sm text-slate-300">{lang === 'zh' ? d.descZh : d.descEn}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Nav Back */}
      <section className="reveal-section">
        <Link
          href="/account"
          className="btn-ghost inline-flex"
        >
          &larr; {t('account.backToAccount', lang)}
        </Link>
      </section>

    </div>
  );
}
