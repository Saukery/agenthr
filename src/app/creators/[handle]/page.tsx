import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ handle: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  const creator = await prisma.creator.findUnique({
    where: { handle },
    select: { name: true, bio: true },
  });
  if (!creator) return { title: 'Creator Not Found — AgentHR' };
  return {
    title: `${creator.name} (@${handle}) — AgentHR`,
    description: creator.bio || `Agent package creator profile for ${creator.name}`,
  };
}

const STATUS_BADGE_STYLES: Record<string, string> = {
  APPROVED: 'bg-emerald-950/50 text-emerald-300 border-emerald-700/40',
  REJECTED: 'bg-red-950/50 text-red-300 border-red-700/40',
  NEEDS_CHANGES: 'bg-amber-950/50 text-amber-300 border-amber-700/40',
  DRAFT: 'bg-white/[0.04] text-slate-400 border-white/[0.06]',
  NEEDS_REVIEW: 'bg-blue-950/50 text-blue-300 border-blue-700/40',
  VALIDATING: 'bg-indigo-950/50 text-indigo-300 border-indigo-700/40',
};

const STATUS_LABELS: Record<string, string> = {
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
  NEEDS_CHANGES: 'Needs Changes',
  DRAFT: 'Draft',
  NEEDS_REVIEW: 'Needs Review',
  VALIDATING: 'Validating',
};

export default async function CreatorDetailPage({ params }: Props) {
  const { handle } = await params;
  const creator = await prisma.creator.findUnique({
    where: { handle },
    include: {
      submissions: {
        orderBy: { createdAt: 'desc' },
      },
    },
  });

  if (!creator) notFound();

  return (
    <div className="max-w-3xl mx-auto space-y-8 reveal-section">
      {/* Back link */}
      <Link
        href="/creators"
        className="text-sm text-slate-300 hover:text-white mb-6 inline-block"
      >
        &larr; Back to Creators
      </Link>

      {/* Creator profile header */}
      <div className="card-outer">
        <div className="card-inner space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h1 className="text-2xl font-bold text-white tracking-[-0.02em]">{creator.name}</h1>
              <p className="text-slate-400 mt-0.5">@{creator.handle}</p>
            </div>
            <span
              className={`shrink-0 inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-[0.03em] uppercase border ${
                creator.verified
                  ? 'bg-emerald-950/50 text-emerald-300 border-emerald-700/40'
                  : 'bg-white/[0.04] text-slate-500 border-white/[0.06]'
              }`}
            >
              {creator.verified ? 'Verified' : 'Unverified'}
            </span>
          </div>

          {creator.bio && (
            <p className="text-sm text-slate-300 leading-relaxed max-w-[65ch]">
              {creator.bio}
            </p>
          )}

          <div className="flex items-center gap-2 text-xs text-slate-400 pt-2 border-t border-white/[0.04]">
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
              />
            </svg>
            <span>
              {creator.submissions.length} submission{creator.submissions.length !== 1 ? 's' : ''}
            </span>
            <span className="text-slate-600">&middot;</span>
            <span>Joined {creator.createdAt.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
        </div>
      </div>

      {/* Submissions section */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Submissions</h2>

        {creator.submissions.length === 0 ? (
          <div className="card-outer">
            <div className="card-inner text-center py-10">
              <svg
                className="w-8 h-8 mx-auto text-slate-500 mb-3"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                />
              </svg>
              <p className="text-slate-300">No submissions yet</p>
              <p className="text-sm text-slate-400 mt-1">
                This creator has not submitted any agent packages yet.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {creator.submissions.map((sub) => {
              const badgeStyle = STATUS_BADGE_STYLES[sub.status] || STATUS_BADGE_STYLES.DRAFT;
              const badgeLabel = STATUS_LABELS[sub.status] || sub.status;

              return (
                <div key={sub.id} className="card-outer">
                  <div className="card-inner flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-semibold text-white">{sub.title}</h3>
                      <div className="flex flex-wrap items-center gap-3 mt-2">
                        <span className="badge-risk text-[11px]" style={{ backgroundColor: sub.riskLevel === 'R4' ? '#dc2626' : sub.riskLevel === 'R3' ? '#f59e0b' : '#6366f1' }}>
                          {sub.riskLevel}
                        </span>
                        <span className="text-xs text-slate-400">
                          {sub.createdAt.toLocaleDateString('zh-CN', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                      </div>
                    </div>
                    <span className={`shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-[0.02em] border ${badgeStyle}`}>
                      {badgeLabel}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
