import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ok } from '@/lib/runtime-api';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q') || '';
  const role = searchParams.get('role') || '';
  const industry = searchParams.get('industry') || '';
  const riskLevel = searchParams.get('riskLevel') || '';
  const page = Math.max(1, parseInt(searchParams.get('page') || '1'));
  const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '20')));

  const where: Record<string, unknown> = { riskLevel: { availableForMVP: true } };
  if (q) { where.OR = [{ name: { contains: q } }, { tagline: { contains: q } }, { description: { contains: q } }]; }
  if (role) where.role = { slug: role };
  if (industry) where.industry = { slug: industry };
  if (riskLevel) where.riskLevel = { slug: riskLevel };

  const [agents, total] = await Promise.all([
    prisma.agent.findMany({
      where: where as any,
      include: { role: true, industry: true, riskLevel: true, tools: { include: { tool: true } } },
      skip: (page - 1) * limit, take: limit,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.agent.count({ where: where as any }),
  ]);

  return NextResponse.json(ok({
    agents: agents.map((a) => ({
      slug: a.slug, name: a.name, tagline: a.tagline,
      riskLevel: a.riskLevel.code, role: a.role.name, industry: a.industry.name,
      tools: a.tools.map((t) => t.tool.name), price: a.price, callable: true,
    })),
    total, page, limit,
  }));
}
