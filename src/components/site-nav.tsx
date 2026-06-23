'use client';
import { usePathname } from 'next/navigation';
import { t, type Lang } from '@/lib/i18n';
import { LanguageToggle } from './language-toggle';

interface NavItem { href: string; key: string; matchPrefix?: boolean }

const ITEMS: NavItem[] = [
  { href: '/demo', key: 'nav.demo' },
  { href: '/real-agents', key: 'nav.realAgents' },
  { href: '/agents', key: 'nav.agents', matchPrefix: true },
  { href: '/pricing', key: 'nav.pricing' },
  { href: '/developers', key: 'nav.developers', matchPrefix: true },
];

const ADMIN_ITEMS: NavItem[] = [
  { href: '/admin', key: 'nav.admin', matchPrefix: true },
  { href: '/dashboard/purchases', key: 'nav.dashboard' },
];

function isActive(item: NavItem, pathname: string): boolean {
  if (item.matchPrefix) return pathname === item.href || pathname.startsWith(item.href + '/');
  return pathname === item.href;
}

export function SiteNav({ lang }: { lang: Lang }) {
  const pathname = usePathname();

  return (
    <nav className="fixed top-5 inset-x-0 z-50 flex justify-center pointer-events-none">
      <div className="nav-pill pointer-events-auto flex items-center gap-1 px-2 py-2 bg-[#111118]/85 border border-white/[0.08] rounded-full backdrop-blur-2xl shadow-[0_4px_24px_-8px_rgba(0,0,0,0.4),0_1px_2px_rgba(255,255,255,0.04)_inset]">
        <a href="/" className={`px-4 py-1.5 text-sm font-semibold tracking-[-0.01em] ${pathname === '/' ? 'text-white' : 'text-slate-300'}`}>
          AgentHR
        </a>
        <span className="w-px h-4 bg-white/[0.10]" />

        {ITEMS.map((item) => {
          const active = isActive(item, pathname);
          return (
            <a key={item.href} href={item.href}
              className={`px-3.5 py-1.5 rounded-full text-[13px] transition-colors duration-200 ${
                active ? 'text-white bg-white/[0.08]' : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              {t(item.key, lang)}
            </a>
          );
        })}

        <span className="w-px h-4 bg-white/[0.10]" />

        {ADMIN_ITEMS.map((item) => {
          const active = isActive(item, pathname);
          return (
            <a key={item.href} href={item.href}
              className={`px-3.5 py-1.5 rounded-full text-[13px] transition-colors duration-200 ${
                active ? 'text-white bg-white/[0.08]' : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.05]'
              }`}
            >
              {t(item.key, lang)}
            </a>
          );
        })}

        <LanguageToggle lang={lang} />
      </div>
    </nav>
  );
}
