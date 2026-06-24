import Link from 'next/link';

interface Props { searchParams: Promise<{ submissionId?: string }>; }

export default async function SubmitSuccessPage({ searchParams }: Props) {
  const { submissionId } = await searchParams;

  return (
    <div className="max-w-2xl mx-auto space-y-8">

      <section className="reveal-section text-center">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/[0.10] border border-emerald-500/[0.14] flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <span className="section-eyebrow">提交成功</span>
        <h1 className="section-title">提交审核成功</h1>
        <p className="section-subtitle mx-auto">
          Agent Package 已成功提交至本地审核队列。当前为 mock 演示流程，无真实上传。
        </p>
      </section>

      {submissionId && (
        <section className="reveal-section">
          <div className="card-outer">
            <div className="card-inner space-y-3">
              <h2 className="text-white font-semibold text-sm">提交编号</h2>
              <code className="text-sm text-indigo-300 bg-white/[0.04] px-4 py-2 rounded block">{submissionId}</code>
              <p className="text-xs text-slate-500">保留此编号以在审核队列中追踪提交。</p>
            </div>
          </div>
        </section>
      )}

      <section className="reveal-section">
        <div className="card-outer">
          <div className="card-inner space-y-3">
            <h2 className="text-white font-semibold text-sm">后续步骤</h2>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>1. 提交已写入本地 SQLite 数据库</li>
              <li>2. 管理员可在审核队列中审批</li>
              <li>3. 审批通过后 Agent 将出现在智能体市场</li>
              <li className="text-xs text-slate-500">当前为本地 mock 审核流程，不是真实生产审核系统。</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="reveal-section">
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/submissions" className="btn-primary">
            查看审核队列
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-black/10 text-xs">&rarr;</span>
          </Link>
          <Link href="/submit/upload" className="btn-ghost">
            继续上传
          </Link>
          <Link href="/agents" className="btn-ghost">
            查看智能体市场
          </Link>
        </div>
      </section>
    </div>
  );
}
