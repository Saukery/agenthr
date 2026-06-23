'use client';
import { t, type Lang } from '@/lib/i18n';

export function LanguageToggle({ lang }: { lang: Lang }) {
  const nextLang: Lang = lang === 'en' ? 'zh' : 'en';
  return (
    <form method="get" action="/api/lang-switch" className="inline">
      <input type="hidden" name="lang" value={nextLang} />
      <button type="submit" className="px-3 py-1.5 rounded-full text-[13px] text-slate-400 hover:text-white hover:bg-white/[0.05] transition-colors duration-200">
        {t('lang.switch', lang)}
      </button>
    </form>
  );
}
