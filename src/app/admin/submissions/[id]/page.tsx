import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { approveSubmission, rejectSubmission } from './actions';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const submission = await prisma.agentSubmission.findUnique({
    where: { id },
    select: { title: true },
  });
  if (!submission) {
    return { title: 'Submission Not Found — AgentHR' };
  }
  return {
    title: `${submission.title} — Submission Review — AgentHR`,
  };
}

const STATUS_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  APPROVED: { bg: 'bg-emerald-950/50', text: 'text-emerald-400', label: 'Approved' },
  REJECTED: { bg: 'bg-red-950/50', text: 'text-red-400', label: 'Rejected' },
  NEEDS_CHANGES: { bg: 'bg-amber-950/50', text: 'text-amber-400', label: 'Needs Changes' },
  DRAFT: { bg: 'bg-gray-950/50', text: 'text-gray-400', label: 'Draft' },
  VALIDATING: { bg: 'bg-blue-950/50', text: 'text-blue-400', label: 'Validating' },
  NEEDS_REVIEW: { bg: 'bg-indigo-950/50', text: 'text-indigo-400', label: 'Needs Review' },
};

const DECISION_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  APPROVE: { bg: 'bg-emerald-950/50', text: 'text-emerald-400', label: 'Approved' },
  REJECT: { bg: 'bg-red-950/50', text: 'text-red-400', label: 'Rejected' },
  NEEDS_CHANGES: { bg: 'bg-amber-950/50', text: 'text-amber-400', label: 'Needs Changes' },
};

const SEVERITY_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  BLOCKER: { bg: 'bg-red-950/50', text: 'text-red-400', label: 'BLOCKER' },
  ERROR: { bg: 'bg-red-950/50', text: 'text-red-400', label: 'ERROR' },
  WARNING: { bg: 'bg-amber-950/50', text: 'text-amber-400', label: 'WARNING' },
  INFO: { bg: 'bg-gray-950/50', text: 'text-gray-400', label: 'INFO' },
};

const RISK_COLORS: Record<string, string> = {
  R0: '#22c55e',
  R1: '#3b82f6',
  R2: '#f59e0b',
  R3: '#ef4444',
  R4: '#7c3aed',
};

export default async function SubmissionDetailPage({ params }: Props) {
  const { id } = await params;

  const submission = await prisma.agentSubmission.findUnique({
    where: { id },
    include: {
      creator: true,
      issues: { orderBy: { createdAt: 'desc' } },
      decisions: { orderBy: { createdAt: 'desc' } },
    },
  });

  if (!submission) notFound();

  const isBlocked =
    submission.riskLevel === 'R3' || submission.riskLevel === 'R4';

  const isApproved = submission.status === 'APPROVED';
  const isRejected = submission.status === 'REJECTED';

  let manifest: Record<string, unknown> = {};
  try {
    manifest = JSON.parse(submission.manifestJson);
  } catch {
    // ignore parse errors
  }

  // Parse validation summary for copy consistency with list page
  let validationPassed: boolean | null = null;
  try {
    const vs = JSON.parse(submission.validationSummaryJson || '{}');
    validationPassed = vs.passed === true;
  } catch {
    // ignore parse errors
  }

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

  const renderDecisionBadge = (d: string) => {
    const style = DECISION_STYLES[d] || DECISION_STYLES.APPROVE;
    return (
      <span
        className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ring-white/[0.06] ${style.bg} ${style.text}`}
      >
        {style.label}
      </span>
    );
  };

  const renderSeverityBadge = (sev: string) => {
    const style = SEVERITY_STYLES[sev] || SEVERITY_STYLES.INFO;
    return (
      <span
        className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ring-white/[0.06] ${style.bg} ${style.text}`}
      >
        {style.label}
      </span>
    );
  };

  const manifestFields: { label: string; key: string }[] = [
    { label: 'Name', key: 'name' },
    { label: 'Version', key: 'version' },
    { label: 'Summary', key: 'summary' },
    { label: 'Role Category', key: 'roleCategory' },
    { label: 'Compatible Tools', key: 'compatibleTools' },
    { label: 'Delivery Types', key: 'deliveryTypes' },
    { label: 'Permissions', key: 'permissions' },
    { label: 'Compliance Notes', key: 'complianceNotes' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 reveal-section">
      <Link
        href="/admin/submissions"
        className="text-sm text-slate-300 hover:text-white mb-2 inline-block"
      >
        &larr; Back to Submission Queue
      </Link>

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
          <strong>内部管理后台 — 审核操作为演示模式</strong>
        </span>
      </div>

      {/* Approved Banner */}
      {isApproved && (
        <div className="rounded-lg border border-emerald-800/50 bg-emerald-950/30 px-4 py-4 text-sm text-emerald-300">
          <div className="flex items-start gap-3">
            <svg
              className="w-5 h-5 flex-shrink-0 mt-0.5 text-emerald-400"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div>
              <strong className="text-emerald-200">已上架</strong>
              <span className="ml-1">
                — 可在
              </span>
              <Link href="/agents" className="text-emerald-300 underline hover:text-emerald-200 ml-1">
                智能体市场
              </Link>
              <span>中查看</span>
            </div>
          </div>
        </div>
      )}

      {/* Rejected Banner */}
      {isRejected && (
        <div className="rounded-lg border border-red-800/50 bg-red-950/30 px-4 py-4 text-sm text-red-300">
          <div className="flex items-start gap-3">
            <svg
              className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-400"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
            <div>
              <strong className="text-red-200">已驳回</strong>
              {submission.reviewNotes && (
                <p className="text-red-300/80 mt-1 text-xs">{submission.reviewNotes}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* R3/R4 Blocked Banner */}
      {isBlocked && (
        <div className="rounded-lg border border-red-800/50 bg-red-950/30 px-4 py-4 text-sm text-red-300">
          <div className="flex items-start gap-3">
            <svg
              className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-400"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
              />
            </svg>
            <div>
              <strong className="text-red-200">BLOCKED</strong>
              <span className="ml-1">
                — R
                {submission.riskLevel === 'R3' ? '3' : '4'} submissions cannot
                be published in V0.2
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="card-outer">
        <div className="card-inner space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="section-title text-2xl font-bold text-white">
                {submission.title}
              </h1>
              <p className="text-sm text-slate-300 mt-1">
                by{' '}
                <Link
                  href={`/creators/${submission.creator.handle}`}
                  className="text-brand-400 hover:text-brand-300 font-medium transition-colors"
                >
                  {submission.creator.name}
                </Link>
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              {renderStatusBadge(submission.status)}
              {renderRiskBadge(submission.riskLevel)}
            </div>
          </div>
        </div>
      </div>

      {/* Package Info */}
      <div className="card-outer">
        <div className="card-inner space-y-3">
          <h2 className="text-sm font-semibold text-slate-200 tracking-wide">
            Package Info
          </h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-slate-400 text-xs">Package Path</span>
              <p className="text-slate-200 font-mono text-xs mt-0.5 break-all">
                {submission.packagePath}
              </p>
            </div>
            <div>
              <span className="text-slate-400 text-xs">Created At</span>
              <p className="text-slate-200 mt-0.5">
                {new Date(submission.createdAt).toLocaleString('zh-CN')}
              </p>
            </div>
            <div>
              <span className="text-slate-400 text-xs">Updated At</span>
              <p className="text-slate-200 mt-0.5">
                {new Date(submission.updatedAt).toLocaleString('zh-CN')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Manifest Summary */}
      <div className="card-outer">
        <div className="card-inner space-y-3">
          <h2 className="text-sm font-semibold text-slate-200 tracking-wide">
            Manifest Summary
          </h2>
          {Object.keys(manifest).length > 0 ? (
            <div className="grid grid-cols-2 gap-4 text-sm">
              {manifestFields.map(({ label, key }) => {
                const value = manifest[key];
                if (value === undefined || value === null) return null;
                const display = Array.isArray(value)
                  ? value.join(', ')
                  : typeof value === 'object'
                    ? JSON.stringify(value)
                    : String(value);
                return (
                  <div key={key}>
                    <span className="text-slate-400 text-xs">{label}</span>
                    <p className="text-slate-200 mt-0.5 break-words">
                      {display}
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-slate-400">
              No manifest data available
            </p>
          )}
        </div>
      </div>

      {/* Validation Results */}
      <div className="card-outer">
        <div className="card-inner space-y-3">
          <h2 className="text-sm font-semibold text-slate-200 tracking-wide">
            验证结果 / Validation Results
            {submission.issues.length > 0 && (
              <span className="text-slate-400 font-normal ml-1">
                ({submission.issues.length} issues)
              </span>
            )}
          </h2>
          {submission.issues.length > 0 ? (
            <div className="space-y-2">
              {submission.issues.map((issue) => (
                <div
                  key={issue.id}
                  className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.03] border border-white/[0.06]"
                >
                  <div className="flex-shrink-0 mt-0.5">
                    {renderSeverityBadge(issue.severity)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-mono text-slate-200">
                      {issue.code}
                    </p>
                    <p className="text-sm text-slate-300 mt-0.5">
                      {issue.message}
                    </p>
                    {issue.filePath && (
                      <p className="text-xs text-slate-500 mt-0.5 font-mono">
                        {issue.filePath}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : validationPassed === true ? (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium bg-emerald-950/50 text-emerald-400 ring-1 ring-inset ring-white/[0.06]">PASS</span>
              <p className="text-sm text-slate-400">Clean — No validation issues found</p>
            </div>
          ) : validationPassed === false ? (
            <div className="flex items-start gap-2">
              <span className="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium bg-red-950/50 text-red-400 ring-1 ring-inset ring-white/[0.06] shrink-0 mt-0.5">FAIL</span>
              <p className="text-sm text-slate-400">
                No issue details available / 暂无详细问题
                <span className="block text-xs text-slate-500 mt-0.5">Validation failed but no per-issue records were stored. Check the validation pipeline logs.</span>
              </p>
            </div>
          ) : (
            <p className="text-sm text-slate-400">
              No validation issues found
            </p>
          )}
        </div>
      </div>

      {/* Review History */}
      <div className="card-outer">
        <div className="card-inner space-y-3">
          <h2 className="text-sm font-semibold text-slate-200 tracking-wide">
            审核日志 / Audit Log
            {submission.decisions.length > 0 && (
              <span className="text-slate-400 font-normal ml-1">
                ({submission.decisions.length} decisions)
              </span>
            )}
          </h2>
          {submission.decisions.length > 0 ? (
            <div className="space-y-3">
              {submission.decisions.map((decision) => (
                <div
                  key={decision.id}
                  className="relative pl-6 pb-3 border-l border-white/[0.08] last:border-l-transparent"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-1 w-2.5 h-2.5 rounded-full bg-brand-500 -translate-x-1/2 ring-2 ring-[#111118]" />

                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-slate-200">
                      {decision.reviewerName}
                    </span>
                    <span className="text-xs text-slate-500">
                      {new Date(decision.createdAt).toLocaleString('zh-CN')}
                    </span>
                  </div>
                  <div className="mb-1">
                    {renderDecisionBadge(decision.decision)}
                  </div>
                  {decision.notes && (
                    <p className="text-sm text-slate-300 mt-1">
                      {decision.notes}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400">
              No review decisions yet
            </p>
          )}
        </div>
      </div>

      {/* Real Action Buttons */}
      <div className="card-outer">
        <div className="card-inner">
          <h2 className="text-sm font-semibold text-slate-200 tracking-wide mb-4">
            Actions
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            {/* Approve Form */}
            {!isApproved && !isRejected && !isBlocked && (
              <form action={approveSubmission}>
                <input type="hidden" name="id" value={submission.id} />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600/30 text-emerald-400 border border-emerald-600/30 px-5 py-2.5 text-sm font-medium hover:bg-emerald-600/50 hover:text-emerald-300 transition-colors"
                >
                  Approve
                </button>
              </form>
            )}

            {/* Reject Form */}
            {!isApproved && !isRejected && !isBlocked && (
              <form action={rejectSubmission}>
                <input type="hidden" name="id" value={submission.id} />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-red-600/30 text-red-400 border border-red-600/30 px-5 py-2.5 text-sm font-medium hover:bg-red-600/50 hover:text-red-300 transition-colors"
                >
                  Reject
                </button>
              </form>
            )}

            {/* Already decided — disabled state */}
            {(isApproved || isRejected) && (
              <div className="group relative">
                <button
                  disabled
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-600/30 text-slate-500 border border-slate-600/30 px-5 py-2.5 text-sm font-medium cursor-not-allowed"
                >
                  {isApproved ? '已批准 / Approved' : '已驳回 / Rejected'}
                </button>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-300 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
                  {isApproved
                    ? '已上架，可在智能体市场中查看'
                    : '已驳回，操作不可逆'}
                </div>
              </div>
            )}

            {/* Blocked state */}
            {isBlocked && !isApproved && !isRejected && (
              <div className="group relative">
                <button
                  disabled
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-600/30 text-slate-500 border border-slate-600/30 px-5 py-2.5 text-sm font-medium cursor-not-allowed"
                >
                  Blocked — R3/R4 not publishable
                </button>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-300 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
                  R3/R4 submissions cannot be published in V0.2
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <p className="text-xs text-slate-400 text-center pt-2">
        Admin page for local testing only &middot; Review actions write to local SQLite
      </p>
    </div>
  );
}
