import Link from 'next/link';
import { cookies } from 'next/headers';
import { t, type Lang } from '@/lib/i18n';

interface Props { searchParams: Promise<{ submissionId?: string }>; }

export default async function SubmitSuccessPage({ searchParams }: Props) {
  const { submissionId } = await searchParams;
  const lang = (cookies().get('lang')?.value as Lang) || 'zh';

  return (
    <div className="max-w-2xl mx-auto space-y-8">

      <section className="reveal-section text-center">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/[0.10] border border-emerald-500/[0.14] flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <span className="section-eyebrow">{t('success.eyebrow', lang)}</span>
        <h1 className="section-title">{t('success.title', lang)}</h1>
        <p className="section-subtitle mx-auto">
          {t('success.subtitle', lang)}
        </p>
      </section>

      {submissionId && (
        <section className="reveal-section">
          <div className="card-outer">
            <div className="card-inner space-y-3">
              <h2 className="text-white font-semibold text-sm">{t('success.submissionId', lang)}</h2>
              <code className="text-sm text-indigo-300 bg-white/[0.04] px-4 py-2 rounded block">{submissionId}</code>
              <p className="text-xs text-slate-500">{t('success.saveId', lang)}</p>
            </div>
          </div>
        </section>
      )}

      <section className="reveal-section">
        <div className="card-outer">
          <div className="card-inner space-y-3">
            <h2 className="text-white font-semibold text-sm">{t('success.nextSteps', lang)}</h2>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>{t('success.step1', lang)}</li>
              <li>{t('success.step2', lang)}</li>
              <li>{t('success.step3', lang)}</li>
              <li className="text-xs text-slate-500">{t('success.mockNote', lang)}</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="reveal-section">
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/submissions" className="btn-primary">
            {t('success.viewQueue', lang)}
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-black/10 text-xs">&rarr;</span>
          </Link>
          <Link href="/submit/upload" className="btn-ghost">
            {t('success.continueUpload', lang)}
          </Link>
          <Link href="/agents" className="btn-ghost">
            {t('success.viewMarket', lang)}
          </Link>
        </div>
      </section>
    </div>
  );
}
