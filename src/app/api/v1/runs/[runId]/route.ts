import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ runId: string }> },
) {
  const { runId } = await params;

  // Try to find in DB first
  const dbRun = await prisma.agentRun.findUnique({
    where: { runId },
  });

  if (dbRun) {
    return NextResponse.json(
      {
        runId: dbRun.runId,
        status: dbRun.status,
        agentSlug: dbRun.agentId,
        inputSummary: dbRun.inputSummary,
        outputPreview: dbRun.outputPreview,
        costCents: dbRun.costCents,
        latencyMs: dbRun.latencyMs,
        createdAt: dbRun.createdAt.toISOString(),
        completedAt: dbRun.completedAt?.toISOString() ?? null,
      },
      { headers: { 'X-AgentHR-Mock': 'true' } },
    );
  }

  // Fallback to mock response
  return NextResponse.json(
    {
      runId,
      status: 'SUCCEEDED',
      agentSlug: 'unknown',
      inputSummary: 'Mock input — no real execution',
      outputPreview: 'Mock output — no real execution',
      costCents: 15,
      latencyMs: 1200,
      createdAt: new Date().toISOString(),
      completedAt: new Date().toISOString(),
    },
    { headers: { 'X-AgentHR-Mock': 'true' } },
  );
}
