import { t, type Lang } from '@/lib/i18n';

export function BeforeAfterPreview({ lang }: { lang: Lang }) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="premium-card p-5 opacity-60">
        <div className="text-xs text-slate-500 uppercase tracking-[0.05em] mb-3">{t('home.preview.before', lang)}</div>
        <div className="text-sm text-slate-400 leading-relaxed space-y-1">
          <p className="text-slate-300 font-medium">{t('home.preview.beforeTitle', lang)}</p>
          <p>{t('home.preview.beforeContent', lang)}</p>
        </div>
      </div>
      <div className="premium-card premium-glow p-5 border-l-4 border-emerald-500/40">
        <div className="text-xs text-emerald-400 uppercase tracking-[0.05em] mb-3">{t('home.preview.after', lang)}</div>
        <div className="text-sm space-y-2">
          <div className="flex items-start gap-2"><span className="text-amber-400 font-bold shrink-0">P1</span><span className="text-slate-300">{t('home.preview.after1', lang)}</span></div>
          <div className="flex items-start gap-2"><span className="text-amber-400 font-bold shrink-0">P1</span><span className="text-slate-300">{t('home.preview.after2', lang)}</span></div>
          <div className="flex items-start gap-2"><span className="text-slate-500 font-bold shrink-0">P2</span><span className="text-slate-400">{t('home.preview.after3', lang)}</span></div>
          <div className="text-xs text-slate-500 mt-2 pt-2 border-t border-white/[0.04]">{t('home.preview.footer', lang)}</div>
        </div>
      </div>
    </div>
  );
}
