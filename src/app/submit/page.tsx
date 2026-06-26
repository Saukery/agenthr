import { prisma } from '@/lib/prisma';
import { SAMPLE_PACKAGES, resolveSamplePath } from '@/lib/submission-samples';
import { validateAgentPackage } from '@/lib/package-validator';
import type { AgentPackageValidationResult } from '@/lib/package-schema';
import { cookies } from 'next/headers';
import { t, type Lang } from '@/lib/i18n';

interface Props {
  searchParams: Promise<{ validate?: string }>;
}

function resultBadgeStyle(passed: boolean): string {
  return passed
    ? 'bg-emerald-950/50 text-emerald-300 border border-emerald-700/40'
    : 'bg-red-950/50 text-red-300 border border-red-700/40';
}

function issueSeverityStyle(severity: string): string {
  switch (severity) {
    case 'error':
      return 'text-red-300 bg-red-950/30 border-red-800/30';
    case 'warning':
      return 'text-amber-300 bg-amber-950/30 border-amber-800/30';
    case 'info':
      return 'text-slate-400 bg-white/[0.04] border-white/[0.06]';
    default:
      return 'text-slate-400 bg-white/[0.04] border-white/[0.06]';
  }
}

export default async function SubmitPage({ searchParams }: Props) {
  const params = await searchParams;
  const lang = (cookies().get('lang')?.value as Lang) || 'zh';
  const validatedSlug = params.validate || null;

  const totalSubmissions = await prisma.agentSubmission.count();

  // Resolve the package if a valid whitelisted slug was provided
  const validatedMeta = validatedSlug
    ? SAMPLE_PACKAGES.find((p) => p.slug === validatedSlug) || null
    : null;

  const packagePath = validatedMeta ? resolveSamplePath(validatedMeta.slug) : null;

  // Run the real validator (static analysis only — no code execution)
  const validationResult: AgentPackageValidationResult | null =
    packagePath ? validateAgentPackage(packagePath) : null;

  return (
    <div className="space-y-10 reveal-section">
      {/* Header */}
      <div>
        <span className="section-eyebrow">{t('submit.eyebrow', lang)}</span>
        <h1 className="section-title">{t('submit.title', lang)}</h1>
        <p className="section-subtitle">
          {t('submit.subtitle', lang)}
        </p>
      </div>

      {/* Mock Banner */}
      <div className="card-outer border-amber-700/30">
        <div className="card-inner border-l-2 border-amber-500/20">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 flex-shrink-0 text-amber-400 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
            </svg>
            <div>
              <h2 className="text-base font-semibold text-amber-300">{t('submit.mockTitle', lang)}</h2>
              <p className="text-sm text-amber-400/80 mt-1">
                {t('submit.mockDesc', lang)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA to upload */}
      <div className="card-outer mt-4">
        <div className="card-inner space-y-3">
          <p className="text-sm text-slate-300">{t('submit.uploadCtaDesc', lang)}</p>
          <div className="flex flex-wrap items-center gap-3">
            <a href="/submit/upload" className="btn-primary">
              {t('submit.startUpload', lang)}
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-black/10 text-xs">&rarr;</span>
            </a>
            <a href="/docs/ai-agent-instructions" className="btn-ghost">
              {t('submit.aiInstructions', lang)}
            </a>
          </div>
        </div>
      </div>

      {/* Submission Flow */}
      <div>
        <span className="section-eyebrow">{t('submit.flowTitle', lang)}</span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
          {[
            { step: '1', title: t('submit.step1Title', lang), desc: t('submit.step1Desc', lang) },
            { step: '2', title: t('submit.step2Title', lang), desc: t('submit.step2Desc', lang) },
            { step: '3', title: t('submit.step3Title', lang), desc: t('submit.step3Desc', lang) },
          ].map((s) => (
            <div key={s.step} className="card-outer">
              <div className="card-inner flex items-start gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-indigo-500/[0.10] border border-indigo-500/[0.14] flex items-center justify-center text-sm font-bold text-indigo-300">
                  {s.step}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white">{s.title}</h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DB stats */}
      <div className="glass-panel px-5 py-3 inline-flex items-center gap-2">
        <span className="text-xs text-slate-400">{t('submit.dbStats', lang)}</span>
        <span className="text-sm font-semibold text-white">{totalSubmissions}</span>
      </div>

      {/* Sample Package Cards */}
      <div>
        <span className="section-eyebrow">{t('submit.samplesTitle', lang)}</span>
        <p className="text-sm text-slate-300 mb-4">
          {t('submit.samplesDesc', lang)}
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          {SAMPLE_PACKAGES.map((pkg) => {
            const isSelected = validatedSlug === pkg.slug;
            const isInvalid = pkg.slug === 'invalid-dangerous-agent';

            return (
              <div key={pkg.slug} className={`card-outer ${isSelected ? 'border-indigo-500/30' : ''}`}>
                <div className="card-inner space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-white">{pkg.name}</h3>
                      <p className="text-sm text-slate-300 mt-0.5">{pkg.description}</p>
                    </div>
                    <span className="badge-risk shrink-0 mt-1" style={{ backgroundColor: pkg.riskLevel === 'R4' ? '#dc2626' : '#6366f1' }}>
                      {pkg.riskLevel}
                    </span>
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-2">
                    <span className="badge-surface">{pkg.role}</span>
                    <span className="badge-surface">samples/agent-packages/{pkg.slug}</span>
                  </div>

                  {/* Invalid warning */}
                  {isInvalid && (
                    <div className="flex items-start gap-2 rounded-lg bg-red-950/30 border border-red-800/30 px-3 py-2">
                      <svg className="w-4 h-4 flex-shrink-0 text-red-400 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                      </svg>
                      <p className="text-xs text-red-300 leading-relaxed">
                        {t('submit.invalidWarning', lang)}
                      </p>
                    </div>
                  )}

                  {/* Validate button */}
                  <form method="GET">
                    <button type="submit" name="validate" value={pkg.slug} className="btn-primary">
                      {t('submit.validate', lang)}
                    </button>
                  </form>

                  {/* Real Validation Result */}
                  {isSelected && validationResult && (
                    <div className="space-y-3 pt-3 border-t border-white/[0.06]">
                      {/* Pass/Fail banner */}
                      <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${resultBadgeStyle(validationResult.pass)}`}>
                        <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                          {validationResult.pass ? (
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          )}
                        </svg>
                        <span className="text-sm font-semibold">
                          {validationResult.pass ? t('submit.pass', lang) : t('submit.fail', lang)}
                        </span>
                        <span className="text-xs opacity-70 ml-auto">
                          {validationResult.stats.errors}E / {validationResult.stats.warnings}W / {validationResult.stats.infos}I
                        </span>
                      </div>

                      {/* Issues list */}
                      {validationResult.issues.length > 0 ? (
                        <div className="space-y-1.5">
                          {validationResult.issues.map((issue, idx) => (
                            <div key={idx} className={`flex items-start gap-2 px-2.5 py-1.5 rounded text-xs border ${issueSeverityStyle(issue.severity)}`}>
                              <span className="font-semibold uppercase shrink-0 w-[72px]">{issue.severity}</span>
                              <div className="min-w-0">
                                <span>{issue.message}</span>
                                {issue.path && (
                                  <span className="text-slate-500 ml-1.5">{issue.path}</span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-slate-500">{t('submit.noIssues', lang)}</p>
                      )}

                      {/* Post-validation actions */}
                      {validationResult.pass ? (
                        <div className="flex items-center gap-2 text-xs text-emerald-400">
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                          {t('submit.readyForReview', lang)}
                        </div>
                      ) : (
                        <div className="text-xs text-red-400">
                          {t('submit.fixIssues', lang)}
                        </div>
                      )}

                      <a href="/submit" className="inline-block text-xs text-slate-400 hover:text-slate-200 transition-colors">
                        &larr; {t('submit.clearAndSelect', lang)}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <p className="text-xs text-slate-500 text-center leading-relaxed max-w-lg mx-auto">
        {t('submit.footerTop', lang)}{' '}
        <code className="text-slate-400 bg-white/[0.04] px-1 rounded">src/lib/package-validator.ts</code>{' '}
        {t('submit.footerStatic', lang)}{' '}
        <code className="text-slate-400 bg-white/[0.04] px-1 rounded">src/lib/submission-samples.ts</code>{' '}
        {t('submit.footerWhitelist', lang)}
      </p>
    </div>
  );
}
