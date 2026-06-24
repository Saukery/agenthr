'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';

interface Props {
  onSearch?: (term: string) => void;
  defaultValue?: string;
}

export function AgentSearchBox({ onSearch, defaultValue }: Props) {
  const router = useRouter();
  const [value, setValue] = useState(defaultValue ?? '');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const term = value.trim();
    if (!term) return;
    if (onSearch) {
      onSearch(term);
    } else {
      router.push(`/agents?q=${encodeURIComponent(term)}`);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-md">
      <svg
        className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none"
        fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
      </svg>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="搜索智能体...合同、报价、小红书、销售..."
        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.10] text-sm text-white placeholder-slate-400 outline-none focus:border-indigo-500/40 focus:bg-white/[0.08] transition-all"
      />
    </form>
  );
}
