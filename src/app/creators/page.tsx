import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export const metadata = {
  title: 'Creators — AgentHR',
  description: 'Browse AI Agent creators and their submitted packages',
};

export default async function CreatorsPage() {
  const creators = await prisma.creator.findMany({
    include: {
      _count: {
        select: { submissions: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="space-y-8 reveal-section">
      <div>
        <span className="section-eyebrow">Directory</span>
        <h1 className="section-title">Creators</h1>
        <p className="section-subtitle">Agent package creators and their submissions</p>
      </div>

      {creators.length === 0 ? (
        <div className="card-outer">
          <div className="card-inner text-center py-12">
            <svg
              className="w-10 h-10 mx-auto text-slate-500 mb-3"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
              />
            </svg>
            <p className="text-slate-300">No creators yet</p>
            <p className="text-sm text-slate-400 mt-1">Creators will appear here once they submit agent packages.</p>
          </div>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 card-stagger">
          {creators.map((creator) => (
            <Link
              key={creator.id}
              href={`/creators/${creator.handle}`}
              className="card-hover block p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="font-semibold text-white truncate">{creator.name}</h2>
                  <p className="text-sm text-slate-400 mt-0.5">@{creator.handle}</p>
                </div>
                <span
                  className={`shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-[0.04em] uppercase ${
                    creator.verified
                      ? 'bg-emerald-950/50 text-emerald-300 border border-emerald-700/40'
                      : 'bg-white/[0.04] text-slate-500 border border-white/[0.06]'
                  }`}
                >
                  {creator.verified ? 'Verified' : 'Unverified'}
                </span>
              </div>

              {creator.bio && (
                <p className="text-sm text-slate-300 mt-3 line-clamp-2 leading-relaxed">
                  {creator.bio}
                </p>
              )}

              <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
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
                  {creator._count.submissions} submission{creator._count.submissions !== 1 ? 's' : ''}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
