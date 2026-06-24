import Link from 'next/link';
import { SAMPLE_PACKAGES } from '@/lib/submission-samples';
import { prisma } from '@/lib/prisma';
import { submitForReview } from './actions';

export default async function UploadPage() {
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
        <span className="section-eyebrow">本地上传</span>
        <h1 className="section-title">上传 Agent Package</h1>
        <p className="section-subtitle">本地存储上传模拟。无云存储，无真实用户认证。</p>
      </div>

      <div className="card-outer border-amber-700/30">
        <div className="card-inner border-l-2 border-amber-500/20">
          <h2 className="text-base font-semibold text-amber-300">仅本地存储</h2>
          <p className="text-sm text-amber-400/80 mt-1">所有上传仅存储在本地 <code className="text-amber-300 bg-amber-950/30 px-1 rounded">storage/</code> 目录。无云存储、无外部网络请求、无真实用户认证。</p>
        </div>
      </div>

      <div>
        <span className="section-eyebrow">模拟上传</span>
        <p className="text-sm text-slate-300 mb-4">选择一个白名单示例 Package，点击&ldquo;提交审核&rdquo;完成上传流程。系统将运行本地静态校验器并写入提交记录。</p>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="premium-card p-3">
            <span className="text-xs text-indigo-400 font-bold">第 1 步</span>
            <p className="text-xs text-slate-400 mt-1">选择下方任意一个示例 Package</p>
          </div>
          <div className="premium-card p-3">
            <span className="text-xs text-indigo-400 font-bold">第 2 步</span>
            <p className="text-xs text-slate-400 mt-1">点击&ldquo;提交审核&rdquo;，成功后跳转至审核队列</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {SAMPLE_PACKAGES.map((pkg) => (
            <div key={pkg.slug} className="card-outer">
              <div className="card-inner space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-white">{pkg.name}</h3>
                    <p className="text-sm text-slate-300">{pkg.description}</p>
                    <p className="text-xs text-slate-500 mt-1">来源: samples/agent-packages/{pkg.slug}</p>
                  </div>
                  <span className="badge-risk" style={{ backgroundColor: pkg.riskLevel === 'R4' ? '#dc2626' : '#6366f1' }}>
                    {pkg.riskLevel}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="badge-surface">{pkg.role}</span>
                </div>
                <div className="pt-3 border-t border-white/[0.06] space-y-2">
                  <p className="text-xs text-slate-400">点击下方按钮，系统将运行本地静态校验器（不执行脚本、不需 API Key），校验通过后自动写入模拟提交记录。</p>
                  <form action={submitForReview}>
                    <input type="hidden" name="slug" value={pkg.slug} />
                    <button type="submit" className="btn-primary text-sm w-full justify-center">
                      提交审核
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-black/10 text-xs">&rarr;</span>
                    </button>
                  </form>
                  <p className="text-xs text-slate-500">提交后将跳转至成功页，可在 Admin 审核队列中查看。</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {recentUploads.length > 0 && (
        <div>
          <span className="section-eyebrow">最近上传</span>
          <div className="space-y-2 mt-4">
            {recentUploads.map((u) => (
              <div key={u.id} className="card-outer">
                <div className="card-inner flex items-center justify-between py-3">
                  <div>
                    <span className="text-sm text-white">{u.originalFilename}</span>
                    <span className="text-xs text-slate-400 ml-3">{u.sizeBytes} bytes</span>
                  </div>
                  <span className={`badge ${u.status === 'VALIDATED' ? 'bg-emerald-950/50 text-emerald-400' : 'bg-red-950/50 text-red-400'}`}>
                    {u.status === 'VALIDATED' ? '已校验' : u.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {recentSubmissions.length > 0 && (
        <div>
          <span className="section-eyebrow">最近提交</span>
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

      <Link href="/submit" className="inline-block text-sm text-slate-400 hover:text-slate-200">&larr; 返回提交页</Link>
    </div>
  );
}
