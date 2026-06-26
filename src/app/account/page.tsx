import Link from 'next/link';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { t, type Lang } from '@/lib/i18n';
import { DEMO_USER } from '@/lib/demo-user';

export default async function AccountPage() {
  const lang = (cookies().get('lang')?.value as Lang) || 'zh';
  const isZh = lang === 'zh';

  // Query real counts from DB (using same mockUser pattern as dashboard pages)
  const user = await prisma.mockUser.findFirst({
    orderBy: { createdAt: 'asc' },
  });

  let purchaseCount = 0;
  let downloadCount = 0;
  let uploadCount = 0;

  if (user) {
    purchaseCount = await prisma.purchase.count({ where: { userId: user.id } });
    downloadCount = await prisma.downloadGrant.count({ where: { userId: user.id } });
    uploadCount = await prisma.uploadedPackage.count();
  }

  const userTypeLabels: { key: string; zh: string; en: string }[] = [
    { key: 'buyer', zh: '购买者', en: 'Buyer' },
    { key: 'developer', zh: '开发者', en: 'Developer' },
  ];

  const stats = [
    { label: t('account.stats.agents', lang), value: '58', icon: '🤖', href: '/agents' },
    { label: t('account.stats.uploads', lang), value: `${uploadCount}`, icon: '📦', href: '/submit/upload' },
    { label: t('account.stats.orders', lang), value: `${purchaseCount}`, icon: '📋', href: '/dashboard/purchases' },
    { label: t('account.stats.downloads', lang), value: `${downloadCount}`, icon: '⬇️', href: '/dashboard/downloads' },
    { label: 'API Keys', value: '2', icon: '🔑', href: '/developers/api-keys' },
    { label: isZh ? '待审核' : 'My Reviews', value: '4', icon: '📝', href: '/account/reviews' },
  ];

  const quickLinks = [
    { label: t('account.myReviews', lang), href: '/account/reviews', desc: t('account.myReviewsDesc', lang) },
    { label: t('account.myUploads', lang), href: '/submit', desc: t('account.myUploadsDesc', lang) },
    { label: t('account.apiKeys', lang), href: '/developers/api-keys', desc: t('account.apiKeysDesc', lang) },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Header / User Profile */}
      <section className="reveal-section">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <span className="section-eyebrow">{t('account.eyebrow', lang)}</span>
            <h1 className="section-title">{DEMO_USER.nameZh} / {DEMO_USER.nameEn}</h1>
            <p className="section-subtitle">{DEMO_USER.email}</p>
            {/* User type badges */}
            <div className="flex flex-wrap gap-2 mt-3">
              {userTypeLabels.map((ut) => (
                <span
                  key={ut.key}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-indigo-500/[0.12] text-indigo-300 border border-indigo-500/[0.18]"
                >
                  {isZh ? ut.zh : ut.en}
                </span>
              ))}
            </div>
          </div>
          <Link href="/auth/sign-in" className="btn-ghost text-xs">
            {t('account.switchAccount', lang)}
          </Link>
        </div>
      </section>

      {/* Mock Banner */}
      <section className="reveal-section">
        <div className="card-outer border-amber-500/20">
          <div className="card-inner">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
              <p className="text-sm text-slate-300">
                <strong className="text-amber-300">{t('account.mockNoticeStrong', lang)}</strong> &mdash; {t('account.mockNotice', lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Cards with Links */}
      <section className="reveal-section">
        <h2 className="text-lg font-semibold text-white mb-4">{t('account.overview', lang)}</h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 card-stagger">
          {stats.map((s) => (
            <Link key={s.label} href={s.href}>
              <div className="card-outer card-reveal card-hover">
                <div className="card-inner text-center py-6">
                  <div className="text-3xl mb-2">{s.icon}</div>
                  <div className="text-2xl font-bold text-white tracking-[-0.02em]">{s.value}</div>
                  <div className="text-[13px] text-slate-400 mt-1">{s.label}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Quick Links */}
      <section className="reveal-section">
        <h2 className="text-lg font-semibold text-white mb-4">{t('account.quickLinks', lang)}</h2>
        <div className="grid md:grid-cols-3 gap-3 card-stagger">
          {quickLinks.map((link) => (
            <Link key={link.label} href={link.href}>
              <div className="card-outer card-reveal card-hover">
                <div className="card-inner">
                  <h3 className="text-white font-medium text-sm mb-1">{link.label}</h3>
                  <p className="text-xs text-slate-400">{link.desc}</p>
                  <div className="mt-3 text-xs text-indigo-400">&rarr; {t('account.go', lang)}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer Nav */}
      <section className="reveal-section">
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
          <Link href="/agents" className="hover:text-white transition-colors">{t('account.browseMarket', lang)}</Link>
          <span className="text-white/[0.06]">/</span>
          <Link href="/developers/api-keys" className="hover:text-white transition-colors">{t('account.apiKeys', lang)}</Link>
          <span className="text-white/[0.06]">/</span>
          <Link href="/auth/sign-in" className="hover:text-white transition-colors">{t('account.signIn', lang)}</Link>
        </div>
      </section>

    </div>
  );
}
