import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ok, err } from '@/lib/runtime-api';

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const agent = await prisma.agent.findUnique({
    where: { slug },
    include: { role: true, industry: true, riskLevel: true, tools: { include: { tool: true } } },
  });
  if (!agent) return NextResponse.json(err('AGENT_NOT_FOUND', `Agent "${slug}" not found.`), { status: 404 });

  const callable = agent.riskLevel.availableForMVP;
  return NextResponse.json(ok({
    slug: agent.slug, name: agent.name, tagline: agent.tagline, description: agent.description,
    riskLevel: agent.riskLevel.code, riskLevelName: agent.riskLevel.nameZh,
    role: agent.role.name, industry: agent.industry.name,
    tools: agent.tools.map((t) => t.tool.name), price: agent.price, status: agent.status,
    callable,
    blockedReason: callable ? null : `R3/R4 agents are not callable in V0.4.1. This agent is risk level ${agent.riskLevel.code}.`,
  }));
}
