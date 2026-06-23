import { prisma } from '@/lib/prisma';

const PROVIDER_LABELS: Record<string, string> = {
  MOCK: 'Mock',
  ALIPAY_SANDBOX: 'Alipay Sandbox',
  WECHAT_PAY_FUTURE: 'WeChat Pay (future)',
  BALANCE_FUTURE: 'Balance (future)',
};

const STATUS_COLORS: Record<string, string> = {
  CREATED: 'text-slate-400',
  REDIRECT_PENDING: 'text-amber-400',
  PAID: 'text-emerald-400',
  FAILED: 'text-red-400',
  CANCELLED: 'text-slate-500',
  REFUNDED: 'text-purple-400',
};

const PROVIDER_STATUS_COLORS: Record<string, string> = {
  ACTIVE: 'text-emerald-400',
  INACTIVE: 'text-slate-500',
  SANDBOX: 'text-amber-400',
};

const EVENT_TYPE_COLORS: Record<string, string> = {
  RETURN: 'text-blue-400',
  NOTIFY: 'text-indigo-400',
  MANUAL_SYNC: 'text-cyan-400',
  REFUND_NOTIFY: 'text-purple-400',
};

const EVENT_STATUS_COLORS: Record<string, string> = {
  RECEIVED: 'text-slate-400',
  VERIFIED: 'text-emerald-400',
  REJECTED: 'text-red-400',
  PROCESSED: 'text-blue-400',
};

const REFUND_STATUS_COLORS: Record<string, string> = {
  CREATED: 'text-slate-400',
  PROCESSED: 'text-emerald-400',
  FAILED: 'text-red-400',
};

function renderBadge(value: string, colorMap: Record<string, string>, defaultColor = 'text-slate-400') {
  const color = colorMap[value] || defaultColor;
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ring-white/[0.06] bg-white/[0.04] ${color}`}>
      {value}
    </span>
  );
}

function renderDate(date: Date | null | undefined) {
  if (!date) return <span className="text-xs text-slate-500">&mdash;</span>;
  return (
    <span className="text-xs text-slate-400 whitespace-nowrap">
      {new Date(date).toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}
    </span>
  );
}

function renderJsonPreview(jsonStr: string | null | undefined) {
  if (!jsonStr) return <span className="text-xs text-slate-500">&mdash;</span>;
  const preview = jsonStr.length > 120 ? jsonStr.substring(0, 120) + '...' : jsonStr;
  return (
    <span className="text-xs text-slate-300 font-mono break-all" title={jsonStr}>
      {preview}
    </span>
  );
}

export default async function AdminPaymentsPage() {
  const [providerConfigs, transactions, events, refunds] = await Promise.all([
    prisma.paymentProviderConfigMock.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.paymentTransaction.findMany({
      orderBy: { createdAt: 'desc' },
      take: 10,
    }),
    prisma.paymentEvent.findMany({
      orderBy: { createdAt: 'desc' },
      take: 10,
    }),
    prisma.paymentRefundMock.findMany({ orderBy: { createdAt: 'desc' } }),
  ]);

  return (
    <div className="space-y-8 reveal-section">
      {/* Banner */}
      <div className="rounded-lg border border-amber-800/40 bg-amber-950/30 px-4 py-3 text-sm text-amber-300 flex items-center gap-2">
        <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
        </svg>
        <span>
          <strong>Admin Mock Only</strong> — No real payments. All data is from mock seed data and sandbox simulation.
        </span>
      </div>

      {/* Header */}
      <div>
        <h1 className="section-title text-2xl font-bold text-white">
          Payment Admin
        </h1>
        <p className="section-subtitle text-sm text-slate-300 mt-1">
          支付管理面板 &middot; V0.5A Mock Only
        </p>
      </div>

      {/* Provider Configs Table */}
      <section>
        <h2 className="text-base font-semibold text-white mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
          Payment Provider Configs
        </h2>
        {providerConfigs.length === 0 ? (
          <div className="rounded-lg border border-slate-700/60 bg-surface-800/80 p-8 text-center">
            <p className="text-slate-300 text-sm">No provider configs found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-slate-700/60">
            <table className="min-w-full divide-y divide-slate-700/60 bg-surface-900 text-sm">
              <thead className="bg-surface-800">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Provider</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Mode</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">App ID</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Gateway URL</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Return URL</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Notify URL</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/40">
                {providerConfigs.map((cfg) => (
                  <tr key={cfg.id} className="hover:bg-surface-700/50 transition-colors">
                    <td className="px-4 py-3 font-medium text-white">{PROVIDER_LABELS[cfg.provider] || cfg.provider}</td>
                    <td className="px-4 py-3">{renderBadge(cfg.mode, PROVIDER_STATUS_COLORS)}</td>
                    <td className="px-4 py-3 text-slate-300 text-xs font-mono">{cfg.appIdMock || <span className="text-slate-500">&mdash;</span>}</td>
                    <td className="px-4 py-3 text-slate-300 text-xs font-mono max-w-[200px] truncate" title={cfg.gatewayUrlMock || ''}>{cfg.gatewayUrlMock || <span className="text-slate-500">&mdash;</span>}</td>
                    <td className="px-4 py-3 text-slate-300 text-xs font-mono max-w-[200px] truncate" title={cfg.returnUrlMock || ''}>{cfg.returnUrlMock || <span className="text-slate-500">&mdash;</span>}</td>
                    <td className="px-4 py-3 text-slate-300 text-xs font-mono max-w-[200px] truncate" title={cfg.notifyUrlMock || ''}>{cfg.notifyUrlMock || <span className="text-slate-500">&mdash;</span>}</td>
                    <td className="px-4 py-3">{renderBadge(cfg.status, PROVIDER_STATUS_COLORS)}</td>
                    <td className="px-4 py-3">{renderDate(cfg.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Transactions Table */}
      <section>
        <h2 className="text-base font-semibold text-white mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          Recent Payment Transactions
        </h2>
        {transactions.length === 0 ? (
          <div className="rounded-lg border border-slate-700/60 bg-surface-800/80 p-8 text-center">
            <p className="text-slate-300 text-sm">No transactions found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-slate-700/60">
            <table className="min-w-full divide-y divide-slate-700/60 bg-surface-900 text-sm">
              <thead className="bg-surface-800">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Order No</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Provider</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Mode</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Trade No (Mock)</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Paid At</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/40">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-surface-700/50 transition-colors">
                    <td className="px-4 py-3 font-medium text-white font-mono text-xs">{tx.orderNo}</td>
                    <td className="px-4 py-3 text-slate-300">{PROVIDER_LABELS[tx.provider] || tx.provider}</td>
                    <td className="px-4 py-3">{renderBadge(tx.mode, PROVIDER_STATUS_COLORS)}</td>
                    <td className="px-4 py-3 text-right text-slate-300 font-mono tabular-nums">{tx.amountCny.toFixed(2)}</td>
                    <td className="px-4 py-3">{renderBadge(tx.status, STATUS_COLORS)}</td>
                    <td className="px-4 py-3 text-slate-300 text-xs font-mono">{tx.tradeNoMock || <span className="text-slate-500">&mdash;</span>}</td>
                    <td className="px-4 py-3">{renderDate(tx.paidAt)}</td>
                    <td className="px-4 py-3">{renderDate(tx.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Events Table */}
      <section>
        <h2 className="text-base font-semibold text-white mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
          Recent Payment Events
        </h2>
        {events.length === 0 ? (
          <div className="rounded-lg border border-slate-700/60 bg-surface-800/80 p-8 text-center">
            <p className="text-slate-300 text-sm">No events found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-slate-700/60">
            <table className="min-w-full divide-y divide-slate-700/60 bg-surface-900 text-sm">
              <thead className="bg-surface-800">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Order No</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Event Type</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Provider</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Signature Verified</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Payload Preview</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/40">
                {events.map((ev) => (
                  <tr key={ev.id} className="hover:bg-surface-700/50 transition-colors">
                    <td className="px-4 py-3 font-medium text-white font-mono text-xs">{ev.orderNo}</td>
                    <td className="px-4 py-3">{renderBadge(ev.eventType, EVENT_TYPE_COLORS)}</td>
                    <td className="px-4 py-3 text-slate-300">{ev.provider}</td>
                    <td className="px-4 py-3">{renderBadge(ev.status, EVENT_STATUS_COLORS)}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 text-xs ${ev.signatureVerifiedMock ? 'text-emerald-400' : 'text-red-400'}`}>
                        {ev.signatureVerifiedMock ? 'Yes' : 'No'}
                      </span>
                    </td>
                    <td className="px-4 py-3 max-w-[200px]">{renderJsonPreview(ev.eventPayloadJson)}</td>
                    <td className="px-4 py-3">{renderDate(ev.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Refunds Table */}
      <section>
        <h2 className="text-base font-semibold text-white mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
          Payment Refunds
        </h2>
        {refunds.length === 0 ? (
          <div className="rounded-lg border border-slate-700/60 bg-surface-800/80 p-8 text-center">
            <p className="text-slate-300 text-sm">No refunds found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-slate-700/60">
            <table className="min-w-full divide-y divide-slate-700/60 bg-surface-900 text-sm">
              <thead className="bg-surface-800">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Order No</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">Amount</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Reason</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/40">
                {refunds.map((ref) => (
                  <tr key={ref.id} className="hover:bg-surface-700/50 transition-colors">
                    <td className="px-4 py-3 font-medium text-white font-mono text-xs">{ref.orderNo}</td>
                    <td className="px-4 py-3 text-right text-slate-300 font-mono tabular-nums">{ref.amountCny.toFixed(2)}</td>
                    <td className="px-4 py-3 text-slate-300 text-xs max-w-[200px] truncate" title={ref.reason || ''}>{ref.reason || <span className="text-slate-500">&mdash;</span>}</td>
                    <td className="px-4 py-3">{renderBadge(ref.status, REFUND_STATUS_COLORS)}</td>
                    <td className="px-4 py-3">{renderDate(ref.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Footer */}
      <p className="text-xs text-slate-400 text-center">
        Admin page for local testing only &middot; Data source: mock seed data &middot; V0.5A
      </p>
    </div>
  );
}
