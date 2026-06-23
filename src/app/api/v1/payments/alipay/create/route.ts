import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ok, err } from '@/lib/runtime-api';
import { getPaymentProvider } from '@/lib/payment-provider';

export async function POST(request: Request) {
  let body: { orderNo?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(err('INVALID_INPUT', 'Request body must be valid JSON with an "orderNo" field.'), { status: 400 });
  }

  const orderNo = (body.orderNo || '').trim();
  if (!orderNo) {
    return NextResponse.json(err('INVALID_INPUT', '"orderNo" is required.'), { status: 400 });
  }

  // Find purchase with agent and riskLevel for R3/R4 blocking
  const purchase = await prisma.purchase.findUnique({
    where: { orderNo },
    include: { agent: { include: { riskLevel: true } } },
  });

  if (!purchase) {
    return NextResponse.json(err('RUN_NOT_FOUND', `Purchase with orderNo "${orderNo}" not found.`), { status: 404 });
  }

  // Validate purchase amount
  if (!purchase.amountCny || purchase.amountCny <= 0) {
    return NextResponse.json(err('INVALID_INPUT', 'Purchase amount is invalid or zero.'), { status: 400 });
  }

  // R3/R4 block — defense in depth before calling provider
  if (!purchase.agent.riskLevel.availableForMVP) {
    return NextResponse.json(
      err('AGENT_BLOCKED', `R3/R4 agents cannot be purchased. Agent "${purchase.agent.slug}" is risk level ${purchase.agent.riskLevel.code}.`, {
        riskLevel: purchase.agent.riskLevel.code,
        agentSlug: purchase.agent.slug,
      }),
      { status: 403 },
    );
  }

  // Call mock provider
  const provider = getPaymentProvider('ALIPAY_SANDBOX');
  const result = await provider.createPayment({
    orderNo: purchase.orderNo,
    amountCny: purchase.amountCny,
  });

  if (!result.success) {
    return NextResponse.json(ok({
      success: false,
      error: result.error || 'Payment creation failed in mock provider.',
      orderNo: purchase.orderNo,
    }));
  }

  return NextResponse.json(ok({
    success: true,
    orderNo: purchase.orderNo,
    transactionId: result.transactionId,
    tradeNoMock: result.tradeNoMock,
    paymentUrlMock: result.paymentUrlMock,
    qrCodeMock: result.qrCodeMock,
  }));
}
