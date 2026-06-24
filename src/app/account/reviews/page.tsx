import Link from 'next/link';

export default function AccountReviewsPage() {
  const reviewDimensions = [
    { name: '准确性', desc: 'Agent 输出结果是否准确可靠' },
    { name: '可用性', desc: 'Agent 是否易于集成和使用' },
    { name: '文档质量', desc: 'README、agent.yaml 等文档是否清晰完整' },
    { name: '性能', desc: '响应速度和资源消耗是否合理' },
    { name: '安全性', desc: '数据处理和权限管理是否安全' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">

      {/* Header */}
      <section className="reveal-section">
        <Link
          href="/account"
          className="text-sm text-slate-400 hover:text-white mb-4 inline-block transition-colors"
        >
          &larr; 返回控制台
        </Link>
        <div>
          <span className="section-eyebrow">Mock 账户</span>
          <h1 className="section-title">我的评价</h1>
          <p className="section-subtitle">管理您在 AgentHR 平台上留下的评价记录。</p>
        </div>
      </section>

      {/* Placeholder */}
      <section className="reveal-section">
        <div className="card-outer">
          <div className="card-inner py-16 text-center">
            <svg className="w-12 h-12 text-slate-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
            </svg>
            <p className="text-slate-400 text-sm max-w-md mx-auto">
              正式上线后显示您的评价记录。当前为 mock 演示。
            </p>
          </div>
        </div>
      </section>

      {/* Review Dimensions */}
      <section className="reveal-section">
        <h2 className="text-lg font-semibold text-white mb-4">评价维度 / Review Dimensions</h2>
        <div className="grid md:grid-cols-2 gap-3 card-stagger">
          {reviewDimensions.map((d) => (
            <div key={d.name} className="card-outer card-reveal">
              <div className="card-inner">
                <div className="flex items-center gap-2 mb-1">
                  <span className="badge-brand">{d.name}</span>
                </div>
                <p className="text-sm text-slate-300">{d.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Nav Back */}
      <section className="reveal-section">
        <Link
          href="/account"
          className="btn-ghost inline-flex"
        >
          &larr; 返回控制台
        </Link>
      </section>

    </div>
  );
}
