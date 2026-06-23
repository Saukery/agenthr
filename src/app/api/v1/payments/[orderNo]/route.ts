import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ok, err } from '@/lib/runtime-api';
import { canTransition, isTerminal } from '@/lib/payment-state-machine';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ orderNo: string }> },
) {
  const { orderNo } = await params;

  // Fetch purchase with agent
  const purchase = await prisma.purchase.findUnique({
    where: { orderNo },
    include: { agent: { include: { riskLevel: true } } },
  });

  if (!purchase) {
    return NextResponse.json(err('RUN_NOT_FOUND', `Purchase with orderNo "${orderNo}" not found.`), { status: 404 });
  }

  // Find latest payment transaction for this orderNo
  const paymentTransaction = await prisma.paymentTransaction.findFirst({
    where: { orderNo },
    orderBy: { createdAt: 'desc' },
  });

  // Find payment events for this orderNo
  const paymentEvents = await prisma.paymentEvent.findMany({
    where: { orderNo },
    orderBy: { createdAt: 'asc' },
  });

  // Find download grant for this purchase
  const downloadGrant = await prisma.downloadGrant.findUnique({
    where: { purchaseId: purchase.id },
  });

  return NextResponse.json(ok({
    purchase: {
      id: purchase.id,
      orderNo: purchase.orderNo,
      userId: purchase.userId,
      amountCny: purchase.amountCny,
      currency: purchase.currency,
      status: purchase.status,
      paymentProvider: purchase.paymentProvider,
      paymentMode: purchase.paymentMode,
      paidAt: purchase.paidAt,
      createdAt: purchase.createdAt,
      updatedAt: purchase.updatedAt,
      agent: {
        slug: purchase.agent.slug,
        name: purchase.agent.name,
        riskLevel: purchase.agent.riskLevel.code,
        availableForMVP: purchase.agent.riskLevel.availableForMVP,
      },
    },
    paymentTransaction: paymentTransaction
      ? {
          id: paymentTransaction.id,
          orderNo: paymentTransaction.orderNo,
          provider: paymentTransaction.provider,
          mode: paymentTransaction.mode,
          tradeNoMock: paymentTransaction.tradeNoMock,
          amountCny: paymentTransaction.amountCny,
          currency: paymentTransaction.currency,
          status: paymentTransaction.status,
          paidAt: paymentTransaction.paidAt,
          createdAt: paymentTransaction.createdAt,
          updatedAt: paymentTransaction.updatedAt,
          canTransitionTo: ['CREATED', 'REDIRECT_PENDING', 'PAID', 'FAILED', 'CANCELLED', 'REFUNDED'].filter(
            (s) => canTransition(paymentTransaction.status as any, s as any),
          ),
          isTerminal: isTerminal(paymentTransaction.status as any),
        }
      : null,
    paymentEvents: paymentEvents.map((e) => ({
      id: e.id,
      transactionId: e.transactionId,
      orderNo: e.orderNo,
      provider: e.provider,
      eventType: e.eventType,
      signatureVerifiedMock: e.signatureVerifiedMock,
      status: e.status,
      createdAt: e.createdAt,
    })),
    downloadGrant: downloadGrant
      ? {
          id: downloadGrant.id,
          purchaseId: downloadGrant.purchaseId,
          packagePath: downloadGrant.packagePath,
          status: downloadGrant.status,
          expiresAt: downloadGrant.expiresAt,
          createdAt: downloadGrant.createdAt,
        }
      : null,
  }));
}
