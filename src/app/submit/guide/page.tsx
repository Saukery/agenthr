import Link from 'next/link';

const steps = [
  {
    step: '01',
    title: 'Prepare Package',
    desc: '在本地构建您的 Agent 包。确保包含所有必需文件：agent.yaml、README.md、system_prompt.md、risk_card.md。按照 Agent Package V0.2 规范组织目录结构。',
  },
  {
    step: '02',
    title: '检查 agent.yaml',
    desc: '验证 agent.yaml 清单文件。确保 name、version、description、author、role、industry、riskLevel 等必填字段完整无误。确认版本号遵循 semver 规范。',
  },
  {
    step: '03',
    title: '上传',
    desc: '将 Agent 包打包为 .zip 或 .tar.gz 格式，通过上传页面提交。我们接受最大 50MB 的包文件。上传后将自动解压并进行静态分析。',
  },
  {
    step: '04',
    title: '验证',
    desc: '系统自动对上传的 Agent 包执行静态验证：检查目录结构、agent.yaml 格式、必填文件完整性、风险等级声明一致性。',
  },
  {
    step: '05',
    title: '审核队列',
    desc: '通过自动验证后，您的 Agent 进入人工审核队列。审核团队将评估 Agent 的质量、安全性和合规性。此阶段通常需要 1-3 个工作日。',
  },
  {
    step: '06',
    title: '已批准',
    desc: '审核通过后，您的 Agent 将获得 "已批准" 状态。您会收到通知，Agent 准备发布到市场。',
  },
  {
    step: '07',
    title: '已发布',
    desc: 'Agent 正式上线 AgentHR 市场。用户可以通过目录浏览、搜索和筛选找到您的 Agent。您可以在控制台查看下载量、评价等统计数据。',
  },
];

export default function SubmitGuidePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">

      {/* Header */}
      <section className="reveal-section">
        <Link
          href="/submit"
          className="text-sm text-slate-400 hover:text-white mb-4 inline-block transition-colors"
        >
          &larr; 返回提交页
        </Link>
        <div>
          <span className="section-eyebrow">V0.2 Submission</span>
          <h1 className="section-title">上传指南 / Upload Guide</h1>
          <p className="section-subtitle">
            了解如何准备、验证和发布 Agent 包到 AgentHR 市场。
          </p>
        </div>
      </section>

      {/* Step Flow */}
      <section className="reveal-section">
        <div className="space-y-3">
          {steps.map((s, i) => (
            <div key={s.step} className="card-outer card-reveal" style={{ animationDelay: `${i * 0.07}s` }}>
              <div className="card-inner flex items-start gap-5">
                {/* Step number */}
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-indigo-500/[0.10] border border-indigo-500/[0.14] flex items-center justify-center">
                  <span className="text-sm font-bold text-indigo-300">{s.step}</span>
                </div>
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-semibold text-base mb-1">{s.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{s.desc}</p>
                </div>
                {/* Connector */}
                {i < steps.length - 1 && (
                  <div className="hidden md:flex flex-col items-center px-2">
                    <div className="w-px h-full bg-white/[0.06]" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="reveal-section">
        <div className="card-outer border-indigo-500/20">
          <div className="card-inner text-center py-8">
            <h2 className="text-lg font-semibold text-white mb-2">准备好上传了吗？</h2>
            <p className="text-sm text-slate-300 mb-5">
              确保您的 Agent 包已准备好，然后前往上传页面提交。
            </p>
            <Link href="/submit/upload" className="btn-primary">
              前往上传 &rarr;
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
