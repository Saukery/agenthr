import Link from 'next/link';

export default function RegisterPage() {
  const userTypes = ['个人', '公司', '开发者', '创作者'] as const;
  const purposes = [
    { value: 'upload', label: '想上传 Agent' },
    { value: 'purchase', label: '想购买 Agent' },
    { value: 'api', label: '想 API 调用' },
  ] as const;

  return (
    <div className="max-w-lg mx-auto space-y-8">

      {/* Header */}
      <section className="reveal-section text-center">
        <span className="section-eyebrow">Demo Account</span>
        <h1 className="section-title">注册 / Register</h1>
        <p className="section-subtitle mx-auto">
          创建您的 AgentHR 演示账户。
        </p>
      </section>

      {/* Registration Form */}
      <section className="reveal-section">
        <div className="card-outer">
          <div className="card-inner space-y-6">
            {/* User Type */}
            <fieldset>
              <legend className="block text-sm text-slate-300 mb-3">用户类型 / User Type</legend>
              <div className="flex flex-wrap gap-2">
                {userTypes.map((type) => (
                  <label
                    key={type}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] cursor-pointer has-[:checked]:border-indigo-500/40 has-[:checked]:bg-indigo-500/10 transition-colors"
                  >
                    <input
                      type="radio"
                      name="userType"
                      defaultChecked={type === '个人'}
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
              <label className="block text-sm text-slate-300 mb-1.5">邮箱 / Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500/40 transition-colors"
                readOnly
              />
            </div>

            {/* Purpose */}
            <fieldset>
              <legend className="block text-sm text-slate-300 mb-3">注册目的 / Purpose</legend>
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
              注册 / Register
            </button>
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
                当前为演示账户系统。不保存真实密码，不处理真实用户隐私。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sign In Link */}
      <section className="reveal-section text-center">
        <p className="text-sm text-slate-400">
          已有账户？
          <Link href="/auth/sign-in" className="text-indigo-400 hover:text-indigo-300 ml-1 transition-colors">
            登录
          </Link>
        </p>
      </section>

    </div>
  );
}
