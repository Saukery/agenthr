import { prisma } from '@/lib/prisma';
import Link from 'next/link';

interface Props {
  searchParams: Promise<{ status?: string }>;
}

const STATUS_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  APPROVED: { bg: 'bg-emerald-950/50', text: 'text-emerald-400', label: 'Approved' },
  REJECTED: { bg: 'bg-red-950/50', text: 'text-red-400', label: 'Rejected' },
  NEEDS_CHANGES: { bg: 'bg-amber-950/50', text: 'text-amber-400', label: 'Needs Changes' },
  DRAFT: { bg: 'bg-gray-950/50', text: 'text-gray-400', label: 'Draft' },
  VALIDATING: { bg: 'bg-blue-950/50', text: 'text-blue-400', label: 'Validating' },
  NEEDS_REVIEW: { bg: 'bg-indigo-950/50', text: 'text-indigo-400', label: 'Needs Review' },
};

const RISK_COLORS: Record<string, string> = {
  R0: '#22c55e',
  R1: '#3b82f6',
  R2: '#f59e0b',
  R3: '#ef4444',
  R4: '#7c3aed',
};

export default async function SubmissionsPage({ searchParams }: Props) {
  const { status } = await searchParams;

  const where =
    status && status in STATUS_STYLES ? { status } : {};

  const submissions = await prisma.agentSubmission.findMany({
    where,
    include: { creator: true },
    orderBy: { createdAt: 'desc' },
  });

  const totalCount = submissions.length;

  const renderStatusBadge = (s: string) => {
    const style = STATUS_STYLES[s] || STATUS_STYLES.DRAFT;
    return (
      <span
        className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ring-white/[0.06] ${style.bg} ${style.text}`}
      >
        {style.label}
      </span>
    );
  };

  const renderRiskBadge = (risk: string) => {
    const color = RISK_COLORS[risk] || '#64748b';
    return (
      <span
        className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
        style={{ backgroundColor: `${color}18`, color }}
      >
        {risk}
      </span>
    );
  };

  const renderValidationSummary = (jsonStr: string | null) => {
    if (!jsonStr) {
      return <span className="text-xs text-slate-500">&mdash;</span>;
    }
    try {
      const data = JSON.parse(jsonStr);
      const passed = data.passed === true;
      const errors = data.errors ?? data.errorCount ?? 0;
      const warnings = data.warnings ?? data.warningCount ?? 0;
      return (
        <div className="flex items-center gap-2 text-xs">
          {passed ? (
            <span className="text-emerald-400 font-medium">PASS</span>
          ) : (
            <span className="text-red-400 font-medium">FAIL</span>
          )}
          {errors > 0 && <span className="text-red-400">{errors} err</span>}
          {warnings > 0 && (
            <span className="text-amber-400">{warnings} warn</span>
          )}
          {errors === 0 && warnings === 0 && passed && (
            <span className="text-slate-400">clean</span>
          )}
          {errors === 0 && warnings === 0 && !passed && (
            <span className="text-slate-400">no details</span>
          )}
        </div>
      );
    } catch {
      return <span className="text-xs text-slate-500">Invalid JSON</span>;
    }
  };

  return (
    <div className="space-y-8 reveal-section">
      {/* Banner */}
      <div className="rounded-lg border border-amber-800/40 bg-amber-950/30 px-4 py-3 text-sm text-amber-300 flex items-center gap-2">
        <svg
          className="w-5 h-5 flex-shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
          />
        </svg>
        <span>
          <strong>内部管理后台 — 仅演示</strong> — 仅限本地管理面板测试
        </span>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="section-title text-2xl font-bold text-white">
            审核队列 / Submission Review Queue
          </h1>
          <p className="section-subtitle text-sm text-slate-300 mt-1">
            共 <strong>{totalCount}</strong> 个提交
            {status && (
              <span>
                ，筛选：
                <strong className="text-brand-400">
                  {STATUS_STYLES[status]?.label || status}
                </strong>
              </span>
            )}
          </p>
        </div>
        <Link
          href="/admin/agents"
          className="text-sm text-brand-400 hover:text-brand-300 font-medium transition-colors"
        >
          &larr; Back to Agents
        </Link>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-400">Filter by status:</span>
        <Link
          href="/admin/submissions"
          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
            !status
              ? 'bg-brand-900/30 text-brand-300 border border-brand-500/20'
              : 'bg-white/[0.06] text-slate-300 border border-white/[0.08] hover:bg-white/[0.10]'
          }`}
        >
          All
        </Link>
        {Object.entries(STATUS_STYLES).map(([key, s]) => (
          <Link
            key={key}
            href={`/admin/submissions?status=${key}`}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              status === key
                ? 'bg-brand-900/30 text-brand-300 border border-brand-500/20'
                : 'bg-white/[0.06] text-slate-300 border border-white/[0.08] hover:bg-white/[0.10]'
            }`}
          >
            {s.label}
          </Link>
        ))}
      </div>

      {/* Table */}
      {totalCount === 0 ? (
        <div className="rounded-lg border border-slate-700/60 bg-surface-800/80 p-12 text-center">
          <p className="text-slate-300 text-sm">
            {status
              ? `没有找到状态为 "${STATUS_STYLES[status]?.label || status}" 的提交`
              : '暂无提交记录'}
          </p>
          {status && (
            <Link
              href="/admin/submissions"
              className="mt-2 inline-block text-sm text-brand-400 hover:text-brand-300"
            >
              清除筛选
            </Link>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-700/60">
          <table className="min-w-full divide-y divide-slate-700/60 bg-surface-900 text-sm">
            <thead className="bg-surface-800">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Creator
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-center text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Risk
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Validation
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Created
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/40">
              {submissions.map((sub) => (
                <tr
                  key={sub.id}
                  className="hover:bg-surface-700/50 transition-colors"
                >
                  <td className="px-4 py-3">
                    <Link
                      href={`/admin/submissions/${sub.id}`}
                      className="font-medium text-white hover:text-brand-300 transition-colors"
                    >
                      {sub.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-slate-300">
                    {sub.creator.name}
                  </td>
                  <td className="px-4 py-3">
                    {renderStatusBadge(sub.status)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {renderRiskBadge(sub.riskLevel)}
                  </td>
                  <td className="px-4 py-3">
                    {renderValidationSummary(sub.validationSummaryJson)}
                  </td>
                  <td className="px-4 py-3 text-slate-400 text-xs whitespace-nowrap">
                    {new Date(sub.createdAt).toLocaleDateString('zh-CN', {
                      year: 'numeric',
                      month: '2-digit',
                      day: '2-digit',
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Footer */}
      <p className="text-xs text-slate-400 text-center">
        Admin page for local testing only &middot; Data source: mock seed data
      </p>
    </div>
  );
}
