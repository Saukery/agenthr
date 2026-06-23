import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import * as fs from 'fs';
import { STORAGE } from '@/lib/storage-paths';

export const dynamic = 'force-dynamic';

interface HealthCheck {
  ok: boolean;
  error?: unknown;
  payload?: unknown;
}

async function checkDb(): Promise<HealthCheck> {
  try {
    const count = await prisma.agent.count();
    return { ok: true, payload: { agentCount: count } };
  } catch (e) {
    return { ok: false, error: 'database unreachable' };
  }
}

function checkStorage(): HealthCheck {
  const dirs = [STORAGE.packages, STORAGE.uploads, STORAGE.extracted, STORAGE.downloads];
  const missing = dirs.filter((d) => !fs.existsSync(d));
  if (missing.length === 0) return { ok: true };
  return { ok: false, error: 'storage dir not available' };
}

export async function GET() {
  const env = process.env.AGENTHR_ENV || 'local';
  const runtimeMode = process.env.RUNTIME_MODE || 'mock';
  const paymentMode = process.env.PAYMENT_MODE || 'mock';

  const db = await checkDb();
  const storage = checkStorage();

  const allOk = db.ok && storage.ok;

  return NextResponse.json({
    ok: allOk,
    service: 'agenthr',
    version: 'V0.6',
    env,
    checks: {
      database: db.ok ? 'ok' : 'error',
      storage: storage.ok ? 'ok' : 'error',
      runtimeMode,
      paymentMode,
    },
    ...(allOk ? {} : {
      error: {
        message: 'one or more health checks failed',
        details: {
          database: db.ok ? undefined : db.error,
          storage: storage.ok ? undefined : storage.error,
        },
      },
    }),
  }, { status: allOk ? 200 : 503 });
}
