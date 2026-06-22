import Link from 'next/link';
import { SAMPLE_PACKAGES } from '@/lib/submission-samples';
import { prisma } from '@/lib/prisma';

export default async function UploadPage() {
  const recentUploads = await prisma.uploadedPackage.findMany({
    orderBy: { createdAt: 'desc' }, take: 10,
  });

  return (
    <div className="space-y-10 reveal-section">
      <div>
        <span className="section-eyebrow">V0.5B Local Upload</span>
        <h1 className="section-title">Upload Agent Package</h1>
        <p className="section-subtitle">Local storage upload simulation. No cloud storage, no real user auth.</p>
      </div>

      <div className="card-outer border-amber-700/30">
        <div className="card-inner border-l-2 border-amber-500/20">
          <h2 className="text-base font-semibold text-amber-300">Local Storage Only</h2>
          <p className="text-sm text-amber-400/80 mt-1">All uploads are stored locally in <code className="text-amber-300 bg-amber-950/30 px-1 rounded">storage/</code>. No cloud storage, no external network requests, no real user authentication.</p>
        </div>
      </div>

      <div>
        <span className="section-eyebrow">Upload Simulation</span>
        <p className="text-sm text-slate-300 mb-4">Select a whitelisted sample package. The system copies it to local storage, runs the static validator, and records the upload.</p>

        <div className="grid gap-4 md:grid-cols-2">
          {SAMPLE_PACKAGES.map((pkg) => (
            <div key={pkg.slug} className="card-outer">
              <div className="card-inner space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-white">{pkg.name}</h3>
                    <p className="text-sm text-slate-300">{pkg.description}</p>
                    <p className="text-xs text-slate-500 mt-1">Source: samples/agent-packages/{pkg.slug}</p>
                  </div>
                  <span className="badge-risk" style={{ backgroundColor: pkg.riskLevel === 'R4' ? '#dc2626' : '#6366f1' }}>
                    {pkg.riskLevel}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="badge-surface">{pkg.role}</span>
                </div>
                <form action={`/api/v1/packages/upload`} method="POST" className="inline">
                  <input type="hidden" name="sampleSlug" value={pkg.slug} />
                  <button type="submit" className="btn-primary text-xs">
                    Simulate Upload
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      </div>

      {recentUploads.length > 0 && (
        <div>
          <span className="section-eyebrow">Recent Uploads</span>
          <div className="space-y-2 mt-4">
            {recentUploads.map((u) => (
              <div key={u.id} className="card-outer">
                <div className="card-inner flex items-center justify-between py-3">
                  <div>
                    <span className="text-sm text-white">{u.originalFilename}</span>
                    <span className="text-xs text-slate-400 ml-3">{u.sizeBytes} bytes</span>
                  </div>
                  <span className={`badge ${u.status === 'VALIDATED' ? 'bg-emerald-950/50 text-emerald-400' : 'bg-red-950/50 text-red-400'}`}>
                    {u.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <Link href="/submit" className="inline-block text-sm text-slate-400 hover:text-slate-200">&larr; Back to Submit</Link>
    </div>
  );
}
