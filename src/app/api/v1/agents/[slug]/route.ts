import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;

  const agent = await prisma.agent.findUnique({
    where: { slug },
    include: {
      role: { select: { slug: true, name: true, nameZh: true } },
      industry: { select: { slug: true, name: true, nameZh: true } },
      riskLevel: { select: { code: true, name: true, nameZh: true, color: true, availableForMVP: true } },
      tools: { include: { tool: { select: { slug: true, name: true, nameZh: true } } } },
    },
  });

  if (!agent) {
    return NextResponse.json(
      { error: 'Agent not found', slug },
      { status: 404, headers: { 'X-AgentHR-Mock': 'true' } },
    );
  }

  const isBlocked = !agent.riskLevel.availableForMVP;

  return NextResponse.json(
    {
      slug: agent.slug,
      name: agent.name,
      tagline: agent.tagline,
      description: agent.description,
      riskLevel: agent.riskLevel,
      role: agent.role,
      industry: agent.industry,
      tools: agent.tools.map((at) => at.tool),
      price: agent.price,
      callable: !isBlocked,
      ...(isBlocked ? { blockedReason: 'R3/R4 agents are not callable in V0.4' } : {}),
    },
    { headers: { 'X-AgentHR-Mock': 'true' } },
  );
}
