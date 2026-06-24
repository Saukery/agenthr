import { type DeliveryMethod } from '@/lib/agent-catalog';

interface AgentDeliveryPanelProps {
  methods: DeliveryMethod[];
}

export function AgentDeliveryPanel({ methods }: AgentDeliveryPanelProps) {
  if (methods.length === 0) return null;

  return (
    <div className="premium-card p-6">
      <h3 className="text-base font-semibold text-white mb-4">交付方式</h3>
      <div className="flex flex-wrap gap-2">
        {methods.map((method, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm bg-white/[0.04] border border-white/[0.06] text-slate-200 hover:bg-white/[0.08] hover:border-white/[0.12] transition-colors"
          >
            <span className="text-base leading-none">{method.icon}</span>
            <span>{method.labelZh}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
