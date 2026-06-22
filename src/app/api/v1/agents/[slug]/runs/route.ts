import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;

  // Check Authorization header
  const authHeader = request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer aghr_mock_')) {
    return NextResponse.json(
      { error: 'Unauthorized. Use Authorization: Bearer aghr_mock_xxx' },
      { status: 401, headers: { 'X-AgentHR-Mock': 'true' } },
    );
  }

  // Fetch agent to check risk level
  const agent = await prisma.agent.findUnique({
    where: { slug },
    include: { riskLevel: { select: { code: true, availableForMVP: true } } },
  });

  if (!agent) {
    return NextResponse.json(
      { error: 'Agent not found', slug },
      { status: 404, headers: { 'X-AgentHR-Mock': 'true' } },
    );
  }

  // Block R3/R4
  if (!agent.riskLevel.availableForMVP) {
    return NextResponse.json(
      {
        blocked: true,
        reason: 'R3/R4 agents are not callable in V0.4',
        riskLevel: agent.riskLevel.code,
      },
      { status: 403, headers: { 'X-AgentHR-Mock': 'true' } },
    );
  }

  // Parse request body
  let input = '';
  try {
    const body = await request.json();
    input = typeof body.input === 'string' ? body.input : '';
  } catch {
    input = '';
  }

  // Mock run result — no real LLM execution
  const runId = 'run_mock_' + Math.random().toString(36).substring(2, 15);

  return NextResponse.json(
    {
      runId,
      status: 'SUCCEEDED',
      outputPreview: 'Mock output for: ' + input.substring(0, 100),
      costCents: 15,
      latencyMs: 1200,
    },
    { headers: { 'X-AgentHR-Mock': 'true' } },
  );
}
