import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ok, err } from '@/lib/runtime-api';
import { DEMO_RUNS } from '@/lib/demo-runs';

export async function GET(_request: Request, { params }: { params: Promise<{ runId: string }> }) {
  const { runId } = await params;

  // 1. Check demo runs first
  const demoRun = DEMO_RUNS.find((r) => r.runId === runId);
  if (demoRun) {
    return NextResponse.json(ok({
      runId: demoRun.runId,
      agentSlug: demoRun.agentSlug,
      status: demoRun.status === 'succeeded' ? 'SUCCEEDED' : demoRun.status === 'failed' ? 'FAILED' : 'SUCCEEDED',
      riskLevel: 'R1',
      inputSummary: demoRun.inputPreview,
      outputPreview: demoRun.outputPreview,
      costCents: demoRun.costCents,
      latencyMs: demoRun.latencyMs,
      createdAt: demoRun.createdAt,
      completedAt: demoRun.createdAt,
    }));
  }

  // 2. Check database runs
  const dbRun = await prisma.agentRun.findUnique({ where: { runId } });
  if (dbRun) {
    return NextResponse.json(ok({
      runId: dbRun.runId,
      status: dbRun.status,
      agentSlug: '',
      riskLevel: dbRun.riskLevel,
      inputSummary: dbRun.inputSummary,
      outputPreview: dbRun.outputPreview,
      costCents: dbRun.costCents,
      latencyMs: dbRun.latencyMs,
      createdAt: dbRun.createdAt.toISOString(),
      completedAt: dbRun.completedAt?.toISOString() || null,
    }));
  }

  // 3. Fallback mock response
  return NextResponse.json(ok({
    runId,
    status: 'SUCCEEDED',
    agentSlug: '',
    riskLevel: 'R1',
    inputSummary: `Mock run ${runId}`,
    outputPreview: 'Mock output — this is a V0.4.1 mock runtime response.',
    costCents: 0,
    latencyMs: 0,
    createdAt: new Date().toISOString(),
    completedAt: new Date().toISOString(),
  }));
}
