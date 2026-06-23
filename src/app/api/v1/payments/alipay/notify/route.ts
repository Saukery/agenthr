import { NextResponse } from 'next/server';
import { ok, err } from '@/lib/runtime-api';
import { getPaymentProvider } from '@/lib/payment-provider';

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(err('INVALID_INPUT', 'Request body must be valid JSON as Alipay notify payload.'), { status: 400 });
  }

  const provider = getPaymentProvider('ALIPAY_SANDBOX');

  // Verify signature (mock — no real crypto)
  const signatureResult = await provider.verifyNotifySignature(body);
  if (!signatureResult.verified) {
    return NextResponse.json(ok({
      success: false,
      message: signatureResult.error || 'Signature verification failed.',
      details: signatureResult.details,
    }));
  }

  // Process the notify payload (transition to PAID, activate grant, etc.)
  const notifyResult = await provider.processNotify(body);

  if (!notifyResult.processed) {
    return NextResponse.json(ok({
      success: false,
      message: notifyResult.error || 'Notify processing failed.',
      transactionStatus: notifyResult.transactionStatus,
      purchaseUpdated: notifyResult.purchaseUpdated,
      grantActivated: notifyResult.grantActivated,
    }));
  }

  return NextResponse.json(ok({
    success: true,
    message: 'Notify processed successfully.',
    transactionStatus: notifyResult.transactionStatus,
    purchaseUpdated: notifyResult.purchaseUpdated,
    grantActivated: notifyResult.grantActivated,
  }));
}
