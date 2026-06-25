import { cookies } from 'next/headers';

export function AdminDemoWarning() {
  const cookieStore = cookies();
  const lang = cookieStore.get('lang')?.value === 'zh' ? 'zh' : 'en';

  const text =
    lang === 'zh'
      ? '当前为 Demo 管理后台 — 正式部署前必须通过 Vercel Password Protection 或 Cloudflare Access 保护 Admin 路由。不应用于公网暴露。'
      : 'Demo Admin Panel — Protect admin routes with Vercel Password Protection or Cloudflare Access before public deployment. Do not expose to the public internet.';

  return (
    <div
      role="alert"
      className="card-outer border-red-700/30"
    >
      <div className="card-inner border-l-2 border-red-500/40">
        <h2 className="text-base font-semibold text-red-300">
          {lang === 'zh' ? '安全警告' : 'Security Warning'}
        </h2>
        <p className="text-sm text-red-400/80 mt-1">{text}</p>
      </div>
    </div>
  );
}
