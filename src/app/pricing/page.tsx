import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '定价 — AgentHR',
  description: 'Mock pricing tiers for AgentHR Agent packages.',
};

interface PricingTier {
  name: string;
  priceLabel: string;
  priceSub: string;
  description: string;
  features: string[];
  cta: string;
  href: string;
  featured?: boolean;
}

const tiers: PricingTier[] = [
  {
    name: '单个智能体包',
    priceLabel: '99 - 299 CNY',
    priceSub: '单个智能体，一次性购买',
    description: '为团队购买独立的 AI 智能体包。每个包包含智能体模板、Manifest 和集成资源。',
    features: [
      '单个智能体模板',
      '标准 Manifest + 插件资源',
      '一次性购买，无订阅',
      '下载授权（演示）',
      'License 密钥（演示）',
    ],
    cta: '浏览智能体',
    href: '/agents',
  },
  {
    name: '行业组合包',
    priceLabel: '799 CNY',
    priceSub: '同一行业 5-10 个智能体',
    description: '行业特定智能体集合的组合定价。获取针对您行业需求量身定制的精选智能体组。',
    features: [
      '同一行业 5-10 个智能体',
      '行业专属精选组合',
      '批量折扣已应用',
      '优先演示支持',
      '即将推出',
    ],
    cta: '查看组合包',
    href: '/industries',
    featured: true,
  },
  {
    name: '企业方案',
    priceLabel: '联系我们',
    priceSub: '私有仓库 + 自定义审查',
    description: '适用于需要私有智能体库、自定义审查流程和专属上线的组织。',
    features: [
      '私有智能体库',
      '自定义审查工作流',
      '专属演示支持',
      '白标选项',
      'SLA 保障（演示）',
    ],
    cta: '联系我们',
    href: '/contact',
  },
];

export default function PricingPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-12">
      {/* Header */}
      <section className="reveal-section text-center">
        <span className="section-eyebrow">Demo Pricing</span>
        <h1 className="section-title">定价</h1>
        <p className="section-subtitle mx-auto">
          当前为演示定价方案。真实支付将在后续版本中接入。
        </p>
      </section>

      {/* Tiers */}
      <section className="reveal-section">
        <div className="grid md:grid-cols-3 gap-4">
          {tiers.map((tier) => (
            <div key={tier.name} className="premium-card p-6 flex flex-col h-full">
                {tier.featured && (
                  <span className="badge-brand self-start mb-3">最受欢迎</span>
                )}
                <h2 className="text-lg font-bold text-white">{tier.name}</h2>
                <div className="mt-3">
                  <span className="text-2xl font-bold text-white tracking-[-0.02em]">
                    {tier.priceLabel}
                  </span>
                  <span className="text-sm text-slate-400 ml-2">{tier.priceSub}</span>
                </div>
                <p className="text-sm text-slate-300 mt-3 leading-relaxed">{tier.description}</p>
                <ul className="mt-4 space-y-2 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="text-sm text-slate-300 flex items-start gap-2">
                      <span className="text-indigo-400 mt-0.5 flex-shrink-0">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Link
                    href={tier.href}
                    className={tier.featured ? 'btn-primary w-full justify-center' : 'btn-ghost w-full justify-center'}
                  >
                    {tier.cta}
                  </Link>
                </div>
                <span className="badge-surface self-center mt-3 text-[10px]">
                  仅演示 — 无真实支付
                </span>
            </div>
          ))}
        </div>
      </section>

      {/* Trial CTA */}
      <section className="reveal-section text-center">
        <div className="card-outer">
          <div className="card-inner p-6 space-y-3">
            <h2 className="text-lg font-semibold text-white">申请试用</h2>
            <p className="text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
              当前为演示定价方案。如需试用或商务合作，请联系我们。真实支付将在后续版本中接入。
            </p>
            <Link href="/contact" className="btn-primary inline-flex">
              申请试用 / 联系我们 →
            </Link>
          </div>
        </div>
      </section>

      {/* Mock Notice */}
      <section className="reveal-section">
        <div className="card-outer">
          <div className="card-inner border-l-2 border-amber-500/20">
            <p className="text-sm text-slate-300 leading-relaxed">
              当前为演示定价方案。真实支付将在后续版本中接入。
              <br />
              <span className="text-slate-400 mt-1 inline-block">
                后续版本将集成支付宝沙箱进行支付测试。
              </span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
