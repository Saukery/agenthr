'use client';

import { useState, useEffect } from 'react';

const STORAGE_KEY = 'agenthr_demo_banner_dismissed';

const BANNER_TEXT: Record<string, { en: string; zh: string }> = {
  demo: {
    en: 'AgentHR Commercial Demo — No real payment, no real LLM, no real password storage. Do not upload real customer data.',
    zh: 'AgentHR 公开演示版 — 不接真实支付、不接真实 LLM、不保存真实密码，请勿上传真实客户资料。',
  },
};

function getLang(): 'en' | 'zh' {
  if (typeof document === 'undefined') return 'en';
  const match = document.cookie.match(/\blang=([^;]+)/);
  if (match) {
    const val = match[1] as 'en' | 'zh';
    if (val === 'en' || val === 'zh') return val;
  }
  return 'en';
}

export function DemoOnlyBanner() {
  const [dismissed, setDismissed] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== 'true') {
      setDismissed(false);
    }
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // localStorage may be unavailable
    }
  };

  if (!mounted || dismissed) return null;

  const lang = getLang();
  const text = BANNER_TEXT.demo[lang];

  return (
    <div
      role="alert"
      className="fixed top-0 inset-x-0 z-[100] flex items-center justify-between gap-3 px-4 py-2 text-sm bg-amber-50 text-amber-900 border-b border-amber-200"
    >
      <span className="flex-1 text-center text-[13px] leading-tight font-medium">
        {text}
      </span>
      <button
        onClick={handleDismiss}
        className="shrink-0 text-amber-700 hover:text-amber-900 transition-colors p-1 rounded hover:bg-amber-100"
        aria-label="Dismiss"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4l8 8M12 4l-8 8" />
        </svg>
      </button>
    </div>
  );
}
