import { NextResponse } from 'next/server';
import { ok, err } from '@/lib/runtime-api';
import { prisma } from '@/lib/prisma';
import * as fs from 'fs';
import * as path from 'path';
import { STORAGE } from '@/lib/storage-paths';

export const dynamic = 'force-dynamic';

const REAL_AGENT_PACKAGES = [
  'packages/real-agents/claude-code-workorder-reviewer',
  'packages/real-agents/construction-claim-reviewer',
  'packages/real-agents/contract-risk-summarizer',
];

interface ReadinessCheck {
  name: string;
  ok: boolean;
  message?: string;
}

async function checkReadiness(): Promise<ReadinessCheck[]> {
  const checks: ReadinessCheck[] = [];

  // 1. Database — at least one agent exists
  try {
    const count = await prisma.agent.count();
    checks.push({
      name: 'database',
      ok: count > 0,
      message: count > 0 ? `${count} agents found` : 'no agents in database',
    });
  } catch (e) {
    checks.push({ name: 'database', ok: false, message: 'database unreachable' });
  }

  // 2. Storage directories
  const dirs: [string, string][] = [
    ['packages', STORAGE.packages],
    ['uploads', STORAGE.uploads],
    ['extracted', STORAGE.extracted],
    ['downloads', STORAGE.downloads],
  ];
  for (const [name, dirPath] of dirs) {
    const exists = fs.existsSync(dirPath);
    checks.push({
      name: `storage.${name}`,
      ok: exists,
      message: exists ? undefined : `${name} directory missing`,
    });
  }

  // 3. Payment mode
  const paymentMode = process.env.PAYMENT_MODE || 'mock';
  checks.push({
    name: 'paymentMode',
    ok: paymentMode === 'mock' || paymentMode === 'sandbox' || paymentMode === 'production',
    message: `mode=${paymentMode}`,
  });

  // 4. Runtime mode
  const runtimeMode = process.env.RUNTIME_MODE || 'mock';
  checks.push({
    name: 'runtimeMode',
    ok: runtimeMode === 'mock' || runtimeMode === 'sandbox' || runtimeMode === 'production',
    message: `mode=${runtimeMode}`,
  });

  // 5. Real agent packages exist
  const cwd = process.cwd();
  for (const pkgRel of REAL_AGENT_PACKAGES) {
    const pkgName = path.basename(pkgRel);
    const fullPath = path.join(cwd, pkgRel);
    const exists = fs.existsSync(fullPath);
    checks.push({
      name: `package.${pkgName}`,
      ok: exists,
      message: exists ? undefined : `package not found: ${pkgRel}`,
    });
  }

  return checks;
}

export async function GET() {
  const checks = await checkReadiness();
  const allOk = checks.every((c) => c.ok);

  if (!allOk) {
    return NextResponse.json(err('RUNTIME_MOCK_ONLY', 'one or more readiness checks failed', { checks }), { status: 503 });
  }

  return NextResponse.json(ok({
    status: 'ready',
    checks,
  }));
}
