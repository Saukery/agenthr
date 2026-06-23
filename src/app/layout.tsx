import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AgentHR — AI 数字员工人才库',
  description: '可浏览、可筛选、可展示的 AI Agent 目录。发现适合你团队的 AI 数字员工。',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="bg-[#09090d]">
      <body className="min-h-screen flex flex-col">
        {/* Floating pill nav */}
        <nav className="fixed top-5 inset-x-0 z-50 flex justify-center pointer-events-none">
          <div className="nav-pill pointer-events-auto flex items-center gap-1 px-2 py-2 bg-[#111118]/85 border border-white/[0.08] rounded-full backdrop-blur-2xl shadow-[0_4px_24px_-8px_rgba(0,0,0,0.4),0_1px_2px_rgba(255,255,255,0.04)_inset]">
            <a href="/" className="px-4 py-1.5 text-sm font-semibold text-white tracking-[-0.01em]">
              AgentHR
            </a>
            <span className="w-px h-4 bg-white/[0.10]" />
            <a href="/agents" className="px-3.5 py-1.5 rounded-full text-[13px] text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors duration-200">
              Agents
            </a>
            <a href="/risk-levels" className="px-3.5 py-1.5 rounded-full text-[13px] text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors duration-200">
              Risk
            </a>
            <a href="/submit" className="px-3.5 py-1.5 rounded-full text-[13px] text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors duration-200">
              Submit
            </a>
            <a href="/creators" className="px-3.5 py-1.5 rounded-full text-[13px] text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors duration-200">
              Creators
            </a>
            <a href="/docs/package-spec" className="px-3.5 py-1.5 rounded-full text-[13px] text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors duration-200">
              Docs
            </a>
            <a href="/demo" className="px-3.5 py-1.5 rounded-full text-[13px] text-white font-medium bg-indigo-600/60 hover:bg-indigo-500/70 transition-colors duration-200">
              Demo
            </a>
            <a href="/pricing" className="px-3.5 py-1.5 rounded-full text-[13px] text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors duration-200">
              Pricing
            </a>
            <a href="/developers" className="px-3.5 py-1.5 rounded-full text-[13px] text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors duration-200">
              Developers
            </a>
            <span className="w-px h-4 bg-white/[0.10]" />
            <a href="/dashboard/purchases" className="px-3.5 py-1.5 rounded-full text-[13px] text-slate-400 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-200">
              Dashboard
            </a>
            <a href="/admin/submissions" className="px-3.5 py-1.5 rounded-full text-[13px] text-slate-400 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-200">
              Review
            </a>
          </div>
        </nav>
        <main className="flex-1 max-w-7xl mx-auto px-6 pt-24 pb-20 w-full">{children}</main>
        <footer className="border-t border-white/[0.05]">
          <div className="max-w-7xl mx-auto px-6 py-8 text-center text-xs text-slate-500">
            AgentHR V0.1 &middot; AI 数字员工人才库 &middot; 仅供技术评估参考
          </div>
        </footer>
      </body>
    </html>
  );
}
