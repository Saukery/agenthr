import Link from 'next/link';
import { SAMPLE_PACKAGES, resolveSamplePath } from '@/lib/submission-samples';
import { prisma } from '@/lib/prisma';
import { submitForReview } from './actions';
import { validateAgentPackage } from '@/lib/package-validator';
import type { AgentPackageValidationResult } from '@/lib/package-schema';
import { cookies } from 'next/headers';
import { t, type Lang } from '@/lib/i18n';

interface Props { searchParams: Promise<{ validate?: string }>; }

export default async function UploadPage({ searchParams }: Props) {
  const lang = (cookies().get('lang')?.value as Lang) || 'zh';
  const params = await searchParams;
  const validatedSlug = params.validate || null;

  const recentUploads = await prisma.uploadedPackage.findMany({
    orderBy: { createdAt: 'desc' }, take: 10,
  });

  // Fetch recent submissions for display
  const recentSubmissions = await prisma.agentSubmission.findMany({
    orderBy: { createdAt: 'desc' },
    take: 10,
    include: { creator: true },
  });

  return (
    <div className="space-y-10 reveal-section">
      <div>
        <span className="section-eyebrow">{t('upload.eyebrow', lang)}</span>
        <h1 className="section-title">{t('upload.title', lang)}</h1>
        <p className="section-subtitle">{t('upload.subtitle', lang)}</p>
      </div>

      <div className="card-outer border-amber-700/30">
        <div className="card-inner border-l-2 border-amber-500/20">
          <h2 className="text-base font-semibold text-amber-300">{t('upload.localOnlyTitle', lang)}</h2>
          <p className="text-sm text-amber-400/80 mt-1">{t('upload.localOnlyDesc', lang)}</p>
        </div>
      </div>

      <div>
        <span className="section-eyebrow">{t('upload.simulateTitle', lang)}</span>
        <p className="text-sm text-slate-300 mb-4">{t('upload.simulateDesc', lang)}</p>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="premium-card p-3">
            <span className="text-xs text-indigo-400 font-bold">{t('upload.step1', lang)}</span>
            <p className="text-xs text-slate-400 mt-1">{t('upload.step1Desc', lang)}</p>
          </div>
          <div className="premium-card p-3">
            <span className="text-xs text-indigo-400 font-bold">{t('upload.step2', lang)}</span>
            <p className="text-xs text-slate-400 mt-1">{t('upload.step2Desc', lang)}</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {SAMPLE_PACKAGES.map((pkg) => {
            const isSelected = validatedSlug === pkg.slug;
            const pkgPath = isSelected ? resolveSamplePath(pkg.slug) : null;
            const result: AgentPackageValidationResult | null = pkgPath ? validateAgentPackage(pkgPath) : null;

            return (
            <div key={pkg.slug} className={`card-outer ${isSelected ? 'border-indigo-500/30' : ''}`}>
              <div className="card-inner space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-white">{pkg.name}</h3>
                    <p className="text-sm text-slate-300">{pkg.description}</p>
                    <p className="text-xs text-slate-500 mt-1">{t('upload.source', lang)}: samples/agent-packages/{pkg.slug}</p>
                  </div>
                  <span className="badge-risk" style={{ backgroundColor: pkg.riskLevel === 'R4' ? '#dc2626' : '#6366f1' }}>
                    {pkg.riskLevel}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="badge-surface">{pkg.role}</span>
                </div>

                {/* Step 1: Validate */}
                <div className="pt-3 border-t border-white/[0.06] space-y-2">
                  <form method="GET">
                    <input type="hidden" name="validate" value={pkg.slug} />
                    <button type="submit" className="btn-primary text-sm w-full justify-center">
                      {t('upload.startValidation', lang)}
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-black/10 text-xs">&rarr;</span>
                    </button>
                  </form>
                </div>

                {/* Step 2: Show result + submit if passed */}
                {isSelected && result && (
                  <div className="space-y-2 pt-3 border-t border-white/[0.06]">
                    {result.pass ? (
                      <>
                        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-950/50 border border-emerald-700/40 text-xs text-emerald-300">
                          ✅ {t('upload.validationPassed', lang)} — {result.stats.errors}E / {result.stats.warnings}W / {result.stats.infos}I
                        </div>
                        <form action={submitForReview}>
                          <input type="hidden" name="slug" value={pkg.slug} />
                          <button type="submit" className="btn-primary text-sm w-full justify-center bg-emerald-600 hover:bg-emerald-500">
                            {t('upload.submitReview', lang)}
                            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-black/10 text-xs">&rarr;</span>
                          </button>
                        </form>
                        <p className="text-xs text-slate-500">{t('upload.afterSubmit', lang)}</p>
                      </>
                    ) : (
                      <div className="space-y-1.5">
                        <div className="px-3 py-2 rounded-lg bg-red-950/50 border border-red-700/40 text-xs text-red-300">
                          ❌ {t('upload.validationFailed', lang)} — {result.stats.errors}E / {result.stats.warnings}W
                        </div>
                        <p className="text-xs text-slate-500">{t('upload.fixAndRetry', lang)}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
            );
          })}
        </div>
      </div>

      {/* ─── 本地上传 / Local Upload Section ───────────────────── */}
      <div className="card-outer">
        <div className="card-inner">
          <h2 className="text-base font-semibold text-white">本地上传 / Local Upload</h2>
          <p className="text-sm text-slate-300 mt-1">
            选择本地 Agent package 文件进行上传。支持 .zip / .tar.gz 格式。
          </p>

          <div className="mt-4 space-y-3">
            {/* Upload Tips */}
            <div className="premium-card p-3">
              <span className="text-xs text-indigo-400 font-bold">文件要求 / File Requirements</span>
              <ul className="mt-2 space-y-1 text-xs text-slate-400">
                <li>• 支持格式: .zip, .tar.gz (仅限单文件上传)</li>
                <li>• 最大 50MB 单个文件</li>
                <li>• 必须包含 agent.yaml 清单文件</li>
                <li>• 文件大小限制: 单个 Package 不超过 50MB</li>
              </ul>
            </div>

            {/* Security Validation Notes */}
            <div className="premium-card p-3 border-red-500/20">
              <span className="text-xs text-red-400 font-bold">安全校验 / Security Validation</span>
              <ul className="mt-2 space-y-1 text-xs text-slate-400">
                <li>• 禁止包含 .env 文件 — <span className="text-red-400">BLOCKED</span></li>
                <li>• 禁止包含 API key / 密钥文件 — <span className="text-red-400">BLOCKED</span></li>
                <li>• 禁止包含 private key (.pem, .key) — <span className="text-red-400">BLOCKED</span></li>
                <li>• 系统将对上传文件进行静态安全扫描</li>
                <li>• 所有上传存储在本地 storage/ 目录，不会上传至云端</li>
              </ul>
            </div>
          </div>

          {/* Upload size limit notice */}
          <div className="mt-4 p-3 rounded-xl bg-amber-500/[0.04] border border-amber-500/[0.10]">
            <p className="text-xs text-amber-400/80">
              <strong className="text-amber-300">注意:</strong> 当前仅支持 Demo 模式下的白名单 Sample Package 上传。
              真实文件上传功能将在后续版本中开放。所有上传数据仅存储在本地 SQLite 数据库中。
            </p>
          </div>
        </div>
      </div>

      {recentUploads.length > 0 && (
        <div>
          <span className="section-eyebrow">{t('upload.recentUploads', lang)}</span>
          <div className="space-y-2 mt-4">
            {recentUploads.map((u) => (
              <div key={u.id} className="card-outer">
                <div className="card-inner flex items-center justify-between py-3">
                  <div>
                    <span className="text-sm text-white">{u.originalFilename}</span>
                    <span className="text-xs text-slate-400 ml-3">{u.sizeBytes} bytes</span>
                  </div>
                  <span className={`badge ${u.status === 'VALIDATED' ? 'bg-emerald-950/50 text-emerald-400' : 'bg-red-950/50 text-red-400'}`}>
                    {u.status === 'VALIDATED' ? t('upload.statusValidated', lang) : u.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {recentSubmissions.length > 0 && (
        <div>
          <span className="section-eyebrow">{t('upload.recentSubmissions', lang)}</span>
          <div className="space-y-2 mt-4">
            {recentSubmissions.map((s) => (
              <div key={s.id} className="card-outer">
                <div className="card-inner flex items-center justify-between py-3">
                  <div>
                    <Link
                      href={`/admin/submissions/${s.id}`}
                      className="text-sm text-white hover:text-brand-300 transition-colors"
                    >
                      {s.title}
                    </Link>
                    <span className="text-xs text-slate-400 ml-3">
                      by {s.creator.name}
                    </span>
                  </div>
                  <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ring-white/[0.06] ${
                    s.status === 'APPROVED'
                      ? 'bg-emerald-950/50 text-emerald-400'
                      : s.status === 'REJECTED'
                        ? 'bg-red-950/50 text-red-400'
                        : s.status === 'NEEDS_REVIEW'
                          ? 'bg-indigo-950/50 text-indigo-400'
                          : 'bg-gray-950/50 text-gray-400'
                  }`}>
                    {s.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <Link href="/submit" className="inline-block text-sm text-slate-400 hover:text-slate-200">&larr; {t('upload.backToSubmit', lang)}</Link>
    </div>
  );
}
