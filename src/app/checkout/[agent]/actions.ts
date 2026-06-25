'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

/**
 * Process a mock purchase: create Purchase, DownloadGrant, and LicenseKey records.
 */
export async function checkoutAction(formData: FormData) {
  const slug = formData.get('slug') as string;
  if (!slug) {
    throw new Error('Missing agent slug');
  }

  const agent = await prisma.agent.findUnique({
    where: { slug },
    include: { riskLevel: true },
  });

  if (!agent) {
    throw new Error(`Agent "${slug}" not found`);
  }

  // Block R3/R4 agents
  const riskCode = agent.riskLevel.code;
  if (riskCode === 'R3' || riskCode === 'R4') {
    throw new Error(`${riskCode} agents are not purchasable in V0.3`);
  }

  // Find the first mock user (matches pattern in dashboard pages)
  const user = await prisma.mockUser.findFirst({
    orderBy: { createdAt: 'asc' },
  });

  if (!user) {
    throw new Error('No mock user found. Seed the database first.');
  }

  // Parse price (strip currency symbol if present, e.g. "¥99" or "Free")
  let amountCny: number;
  if (agent.price === 'Free' || agent.price === '免费') {
    amountCny = 0;
  } else {
    const cleaned = agent.price.replace(/[^0-9.]/g, '');
    amountCny = parseFloat(cleaned) || 0;
  }

  // Generate a deterministic order number
  const seq = String(Math.floor(Math.random() * 99999)).padStart(5, '0');
  const orderNo = `ORD-2026-${seq}`;

  // Find or create the agent package path
  const packagePath = agent.packagePath || `samples/agent-packages/${slug}`;

  // Create Purchase record
  const purchase = await prisma.purchase.create({
    data: {
      userId: user.id,
      agentId: agent.id,
      orderNo,
      amountCny,
      currency: 'CNY',
      status: 'PAID',
      paymentProvider: 'mock',
      paymentMode: 'mock',
      paidAt: new Date(),
    },
  });

  // Create DownloadGrant
  await prisma.downloadGrant.create({
    data: {
      purchaseId: purchase.id,
      userId: user.id,
      agentId: agent.id,
      packagePath,
      status: 'ACTIVE',
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year
    },
  });

  // Create LicenseKey
  const key = `AGHR-${slug.toUpperCase().replace(/-/g, '')}-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
  await prisma.licenseKey.create({
    data: {
      purchaseId: purchase.id,
      key,
      status: 'ACTIVE',
    },
  });

  revalidatePath('/dashboard/purchases');
  revalidatePath('/dashboard/downloads');
  revalidatePath(`/orders/${orderNo}`);

  redirect(`/checkout/${slug}/success?orderNo=${orderNo}`);
}
