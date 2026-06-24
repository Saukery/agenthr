import Link from 'next/link';

const mockSubmission = {
  name: '@agenthr/contract-risk-summarizer',
  version: '0.2.1',
  role: '合同风险',
  industry: '法律',
  riskLevel: 'R2',
  submittedAt: '2026-06-24 14:30 UTC+8',
  estimatedReview: '1-3 个工作日',
};

export default function SubmitSuccessPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">

      {/* Header */}
      <section className="reveal-section text-center">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/[0.10] border border-emerald-500/[0.14] flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <span className="section-eyebrow">提交成功</span>
        <h1 className="section-title">提交成功!</h1>
        <p className="section-subtitle mx-auto">
          您的 Agent 包已成功提交，正在等待审核。
        </p>
      </section>

      {/* Submission Summary */}
      <section className="reveal-section">
        <div className="card-outer">
          <div className="card-inner space-y-4">
            <h2 className="text-white font-semibold text-base">提交摘要 / Submission Summary</h2>
            <div className="divide-y divide-white/[0.06]">
              {Object.entries(mockSubmission).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between py-2.5 text-sm">
                  <span className="text-slate-400 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase())}
                  </span>
                  <span className="text-white font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="reveal-section">
        <div className="card-outer">
          <div className="card-inner space-y-3">
            <h2 className="text-white font-semibold text-base">后续步骤 / Next Steps</h2>
            <ul className="space-y-2">
              {[
                '系统正在进行自动静态验证',
                '验证通过后进入人工审核队列',
                '审核结果将通过控制台通知您',
                '批准后 Agent 将自动发布到市场',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                  <svg className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Action Links */}
      <section className="reveal-section">
        <div className="flex flex-wrap items-center gap-3 justify-center">
          <Link href="/account" className="btn-primary">
            查看我的上传
          </Link>
          <Link href="/agents" className="btn-ghost">
            浏览市场
          </Link>
        </div>
      </section>

    </div>
  );
}
