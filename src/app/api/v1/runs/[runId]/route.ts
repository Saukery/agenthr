import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ok, err } from '@/lib/runtime-api';

export async function GET(_request: Request, { params }: { params: Promise<{ runId: string }> }) {
  const { runId } = await params;

  const run = await prisma.agentRun.findUnique({ where: { runId } });
  if (run) {
    return NextResponse.json(ok({
      runId: run.runId, status: run.status, agentSlug: '', riskLevel: run.riskLevel,
      inputSummary: run.inputSummary, outputPreview: run.outputPreview,
      costCents: run.costCents, latencyMs: run.latencyMs,
      createdAt: run.createdAt.toISOString(), completedAt: run.completedAt?.toISOString() || null,
    }));
  }

  return NextResponse.json(ok({
    runId, status: 'SUCCEEDED',
    agentSlug: '', riskLevel: 'R1',
    inputSummary: `Mock run ${runId}`,
    outputPreview: 'Mock output — this is a V0.4.1 mock runtime response.',
    costCents: 0, latencyMs: 0,
    createdAt: new Date().toISOString(), completedAt: new Date().toISOString(),
  }));
}
