import Link from 'next/link';

export default function SignInPage() {
  return (
    <div className="max-w-lg mx-auto space-y-8">

      {/* Header */}
      <section className="reveal-section text-center">
        <span className="section-eyebrow">Demo Account</span>
        <h1 className="section-title">登录 / Sign In</h1>
        <p className="section-subtitle mx-auto">
          使用演示账户快速体验 AgentHR 平台功能。
        </p>
      </section>

      {/* Sign In Form */}
      <section className="reveal-section">
        <div className="card-outer">
          <div className="card-inner space-y-6">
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

            {/* Password */}
            <div>
              <label className="block text-sm text-slate-300 mb-1.5">密码 / Password</label>
              <input
                type="password"
                placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500/40 transition-colors"
                readOnly
              />
            </div>

            {/* Sign In Button */}
            <button
              disabled
              className="btn-primary w-full justify-center opacity-50 cursor-not-allowed"
            >
              Sign In
            </button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/[0.06]" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-[#111118] px-3 text-slate-500">or</span>
              </div>
            </div>

            {/* Demo User Button */}
            <Link
              href="/account"
              className="btn-ghost w-full justify-center text-indigo-300 border-indigo-500/20 hover:border-indigo-500/40"
            >
              继续为 Demo 用户
            </Link>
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

      {/* Register Link */}
      <section className="reveal-section text-center">
        <p className="text-sm text-slate-400">
          没有账户？
          <Link href="/auth/register" className="text-indigo-400 hover:text-indigo-300 ml-1 transition-colors">
            注册
          </Link>
        </p>
      </section>

    </div>
  );
}
