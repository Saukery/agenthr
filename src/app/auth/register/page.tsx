import Link from 'next/link';
import { cookies } from 'next/headers';
import { t, type Lang } from '@/lib/i18n';

export default function RegisterPage() {
  const lang = (cookies().get('lang')?.value as Lang) || 'zh';

  const userTypes = [
    t('auth.userType.individual', lang),
    t('auth.userType.company', lang),
    t('auth.userType.developer', lang),
    t('auth.userType.creator', lang),
  ] as const;

  const purposes = [
    { value: 'upload', label: t('auth.register.purpose.upload', lang) },
    { value: 'purchase', label: t('auth.register.purpose.purchase', lang) },
    { value: 'api', label: t('auth.register.purpose.api', lang) },
  ] as const;

  return (
    <div className="max-w-lg mx-auto space-y-8">

      {/* Header */}
      <section className="reveal-section text-center">
        <span className="section-eyebrow">{t('auth.register.eyebrow', lang)}</span>
        <h1 className="section-title">{t('auth.register.title', lang)}</h1>
        <p className="section-subtitle mx-auto">
          {t('auth.register.subtitle', lang)}
        </p>
      </section>

      {/* Registration Form */}
      <section className="reveal-section">
        <div className="card-outer">
          <div className="card-inner space-y-6">
            {/* User Type */}
            <fieldset>
              <legend className="block text-sm text-slate-300 mb-3">{t('auth.register.userType', lang)}</legend>
              <div className="flex flex-wrap gap-2">
                {userTypes.map((type) => (
                  <label
                    key={type}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] cursor-pointer has-[:checked]:border-indigo-500/40 has-[:checked]:bg-indigo-500/10 transition-colors"
                  >
                    <input
                      type="radio"
                      name="userType"
                      defaultChecked={type === t('auth.userType.individual', lang)}
                      className="accent-indigo-500"
                      readOnly
                    />
                    <span className="text-sm text-slate-300">{type}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Email */}
            <div>
              <label className="block text-sm text-slate-300 mb-1.5">{t('auth.register.email', lang)}</label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500/40 transition-colors"
                readOnly
              />
            </div>

            {/* Purpose */}
            <fieldset>
              <legend className="block text-sm text-slate-300 mb-3">{t('auth.register.purpose', lang)}</legend>
              <div className="space-y-2">
                {purposes.map((p) => (
                  <label
                    key={p.value}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/[0.04] border border-white/[0.08] cursor-pointer has-[:checked]:border-indigo-500/40 has-[:checked]:bg-indigo-500/10 transition-colors"
                  >
                    <input
                      type="checkbox"
                      defaultChecked={p.value === 'upload'}
                      className="accent-indigo-500"
                      readOnly
                    />
                    <span className="text-sm text-slate-300">{p.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Register Button */}
            <button
              disabled
              className="btn-primary w-full justify-center opacity-50 cursor-not-allowed"
            >
              {t('auth.register.button', lang)}
            </button>
          </div>
        </div>
      </section>

      {/* Registration Success / Link to Account */}
      <section className="reveal-section">
        <div className="card-outer border-emerald-500/20">
          <div className="card-inner">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="text-sm text-slate-300">
                  <strong className="text-emerald-300">
                    {lang === 'zh' ? '演示账户注册成功' : 'Demo Account Registered'}
                  </strong>
                </p>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  {lang === 'zh'
                    ? '注册成功后，您可以直接前往个人中心查看和管理您的账户。'
                    : 'After successful registration, go to your account page to manage your profile.'}
                </p>
                <Link
                  href="/account"
                  className="inline-block mt-3 text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  {lang === 'zh' ? '前往个人中心 →' : 'Go to Account →'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mock Notice */}
      <section className="reveal-section">
        <div className="card-outer border-amber-700/20">
          <div className="card-inner">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
              <p className="text-sm text-slate-300">
                {t('auth.register.mockNotice', lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sign In Link */}
      <section className="reveal-section text-center">
        <p className="text-sm text-slate-400">
          {t('auth.register.hasAccount', lang)}
          <Link href="/auth/sign-in" className="text-indigo-400 hover:text-indigo-300 ml-1 transition-colors">
            {t('auth.register.signIn', lang)}
          </Link>
        </p>
      </section>

    </div>
  );
}
