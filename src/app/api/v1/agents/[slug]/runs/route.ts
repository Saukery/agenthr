import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ok, err, validateMockAuth } from '@/lib/runtime-api';

export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  if (!validateMockAuth(request)) {
    return NextResponse.json(err('UNAUTHORIZED', 'Missing or invalid Authorization header. Use: Bearer aghr_mock_xxx'), { status: 401 });
  }

  let body: { input?: string };
  try { body = await request.json(); } catch {
    return NextResponse.json(err('INVALID_INPUT', 'Request body must be valid JSON with an "input" field.'), { status: 400 });
  }

  const input = (body.input || '').trim();
  if (!input) return NextResponse.json(err('INVALID_INPUT', '"input" field is required and must be a non-empty string.'), { status: 400 });
  if (input.length > 8000) return NextResponse.json(err('INVALID_INPUT', '"input" exceeds maximum length of 8000 characters.'), { status: 400 });

  const { slug } = await params;
  const agent = await prisma.agent.findUnique({ where: { slug }, include: { riskLevel: true } });
  if (!agent) return NextResponse.json(err('AGENT_NOT_FOUND', `Agent "${slug}" not found.`), { status: 404 });

  if (!agent.riskLevel.availableForMVP) {
    return NextResponse.json(err('AGENT_BLOCKED', `R3/R4 agents are not callable in V0.4.1. Agent "${slug}" is risk level ${agent.riskLevel.code}.`, { riskLevel: agent.riskLevel.code }), { status: 403 });
  }

  const runId = `run_mock_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const costCents = 15 + Math.floor(Math.random() * 30);
  const latencyMs = 800 + Math.floor(Math.random() * 2500);

  return NextResponse.json(ok({
    runId, status: 'SUCCEEDED',
    agentSlug: slug,
    inputSummary: input.substring(0, 100),
    outputPreview: `Mock output for "${input.substring(0, 60)}..." — this is a V0.4.1 mock runtime response. No real LLM was called.`,
    costCents, latencyMs,
    createdAt: new Date().toISOString(),
    completedAt: new Date().toISOString(),
  }));
}
