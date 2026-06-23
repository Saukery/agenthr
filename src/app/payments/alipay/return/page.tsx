import Link from 'next/link';

interface Props {
  searchParams: Promise<{ orderNo?: string; [key: string]: string | undefined }>;
}

export default async function AlipayReturnPage({ searchParams }: Props) {
  const params = await searchParams;
  const orderNo = params.orderNo || null;
  const mockReturnStatus = params.out_trade_no ? 'return_received' : 'no_order';

  return (
    <div className="max-w-lg mx-auto pt-12 space-y-8 reveal-section">
      {/* Icon */}
      <div className="flex justify-center">
        <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
          <svg className="w-8 h-8 text-amber-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 0 3 6h18a.75.75 0 0 0-.75-.75H3.75Z" />
          </svg>
        </div>
      </div>

      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-white tracking-[-0.02em]">
          Payment Return
        </h1>
        <p className="text-slate-400 text-sm mt-2">
          Alipay Sandbox Mock &middot; Return URL
        </p>
      </div>

      {/* Status Card */}
      <div className="glass-panel p-6 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-400">Order No</span>
          <span className="text-sm font-mono text-white font-medium">
            {orderNo || <span className="text-slate-500">&mdash;</span>}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-slate-400">Return Status</span>
          <span className="inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ring-white/[0.06] bg-amber-950/50 text-amber-400">
            {mockReturnStatus === 'return_received' ? 'Return Received' : 'No Order'}
          </span>
        </div>
      </div>

      {/* Warning Banner */}
      <div className="rounded-lg border border-amber-800/40 bg-amber-950/30 px-4 py-3 text-sm text-amber-300">
        <div className="flex items-start gap-2">
          <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
          </svg>
          <span>
            <strong>Return URL is for UX only</strong> &mdash; payment confirmation comes from notify_url. This page
            does not update purchase or grant status. Only the <code className="bg-white/[0.08] text-slate-300 px-1 py-0.5 rounded text-xs font-mono">POST /api/v1/payments/alipay/notify</code> endpoint
            can transition a payment to PAID.
          </span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-center gap-4">
        {orderNo && (
          <Link
            href={`/orders/${orderNo}`}
            className="btn-primary text-sm"
          >
            View Order Details
          </Link>
        )}
        <Link
          href="/agents"
          className="btn-ghost text-sm"
        >
          Browse Agents
        </Link>
      </div>

      {/* Mock Disclaimer */}
      <div className="text-center text-xs text-slate-500 space-y-1">
        <p>Alipay Sandbox Mock &middot; V0.5A</p>
        <p>No real payment has been processed. This page simulates the return URL redirect after a mock Alipay payment.</p>
      </div>
    </div>
  );
}
