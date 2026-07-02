import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { SiteNav } from '@/components/site-nav';
import { DemoOnlyBanner } from '@/components/demo-only-banner';
import './globals.css';

export const metadata: Metadata = {
  title: 'AgentHR — AI 数字员工人才库',
  description: '可浏览、可筛选、可展示的 AI Agent 目录。发现适合你团队的 AI 数字员工。',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieLang = cookies().get('lang')?.value as 'en' | 'zh' | undefined;
  const lang = cookieLang || 'en';
  return (
    <html lang={lang} className="bg-[#09090d]">
      <body className="min-h-screen flex flex-col">
        <DemoOnlyBanner />
        <SiteNav lang={lang} />
        <main className="flex-1 max-w-7xl mx-auto px-6 pt-24 pb-20 w-full">{children}</main>
        <footer className="border-t border-white/[0.05]">
          <div className="max-w-7xl mx-auto px-6 py-8 text-center text-xs text-slate-500">
            AgentHR Commercial Demo v0.1 &middot; AI 数字员工人才库 &middot; 公开演示版
          </div>
        </footer>
      </body>
    </html>
  );
}
