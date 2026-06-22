import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing — AgentHR',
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
    name: 'Agent Package',
    priceLabel: '99 - 299 CNY',
    priceSub: 'per agent, one-time',
    description: 'Purchase individual AI agent packages for your team. Each package includes the agent template, manifests, and integration assets.',
    features: [
      'Single agent template',
      'Standard manifest + plugin assets',
      'One-time payment, no subscription',
      'Download grant (mock)',
      'License key (mock)',
    ],
    cta: 'Browse Agents',
    href: '/agents',
  },
  {
    name: 'Industry Bundle',
    priceLabel: '799 CNY',
    priceSub: '5-10 agents per industry',
    description: 'Bundle pricing for industry-specific agent collections. Get a curated set of agents tailored to your industry needs.',
    features: [
      '5-10 agents in same industry',
      'Industry-specific curation',
      'Bulk discount applied',
      'Priority mock support',
      'Coming in V0.4',
    ],
    cta: 'View Bundles',
    href: '/industries',
    featured: true,
  },
  {
    name: 'Enterprise',
    priceLabel: 'Contact Us',
    priceSub: 'private library + custom review',
    description: 'For organizations needing a private agent library, custom review pipelines, and dedicated onboarding.',
    features: [
      'Private agent library',
      'Custom review workflows',
      'Dedicated mock support',
      'White-label options',
      'SLA guarantees (mock)',
    ],
    cta: 'Contact Sales',
    href: '#',
  },
];

export default function PricingPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-12">
      {/* Header */}
      <section className="reveal-section text-center">
        <span className="section-eyebrow">Mock Pricing</span>
        <h1 className="section-title">Pricing</h1>
        <p className="section-subtitle mx-auto">
          Explore our mock pricing tiers for AI agent packages. No real payments accepted in V0.3.
        </p>
      </section>

      {/* Tiers */}
      <section className="reveal-section">
        <div className="grid md:grid-cols-3 gap-4">
          {tiers.map((tier) => (
            <div key={tier.name} className="card-outer card-reveal">
              <div className="card-inner flex flex-col h-full">
                {tier.featured && (
                  <span className="badge-brand self-start mb-3">Most Popular</span>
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
                  Mock &mdash; No Real Payment
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mock Notice */}
      <section className="reveal-section">
        <div className="card-outer">
          <div className="card-inner border-l-2 border-amber-500/20">
            <p className="text-sm text-slate-300 leading-relaxed">
              All prices displayed above are <strong className="text-amber-300">mock values</strong> for demonstration purposes only. No real payment processing is available in V0.3.
              <br />
              <span className="text-slate-400 mt-1 inline-block">
                V0.4 will integrate Alipay Sandbox for sandbox payment testing.
              </span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
