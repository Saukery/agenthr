import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q');
  const role = searchParams.get('role');
  const industry = searchParams.get('industry');
  const riskLevel = searchParams.get('riskLevel');
  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
  const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '20', 10)));

  // Only expose R0-R2 agents in V0.4
  const where: Record<string, unknown> = {
    riskLevel: { availableForMVP: true },
  };

  if (q) {
    where.OR = [
      { name: { contains: q } },
      { tagline: { contains: q } },
      { description: { contains: q } },
    ];
  }
  if (role) {
    where.role = { slug: role };
  }
  if (industry) {
    where.industry = { slug: industry };
  }
  if (riskLevel) {
    where.riskLevel = { ...((where.riskLevel as object) || {}), slug: riskLevel };
  }

  const [agents, total] = await Promise.all([
    prisma.agent.findMany({
      where,
      include: {
        role: { select: { slug: true, name: true, nameZh: true } },
        industry: { select: { slug: true, name: true, nameZh: true } },
        riskLevel: { select: { code: true, name: true, nameZh: true, color: true } },
        tools: { include: { tool: { select: { slug: true, name: true, nameZh: true } } } },
      },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.agent.count({ where }),
  ]);

  const agentsResponse = agents.map((agent) => ({
    slug: agent.slug,
    name: agent.name,
    tagline: agent.tagline,
    description: agent.description,
    role: agent.role,
    industry: agent.industry,
    riskLevel: agent.riskLevel,
    tools: agent.tools.map((at) => at.tool),
    price: agent.price,
  }));

  return NextResponse.json(
    { agents: agentsResponse, total, page, limit },
    { headers: { 'X-AgentHR-Mock': 'true' } },
  );
}
