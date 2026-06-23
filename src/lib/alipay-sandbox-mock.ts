// ─── Alipay Sandbox Mock V0.5A ──────────────────────────────
import type { CreatePaymentInput, CreatePaymentResult, VerifySignatureResult, NotifyResult, PaymentProviderInterface } from './payment-types';
import { prisma } from './prisma';

export function createAlipaySandboxMock(): PaymentProviderInterface {
  return {
    async createPayment(input: CreatePaymentInput): Promise<CreatePaymentResult> {
      const purchase = await prisma.purchase.findUnique({ where: { orderNo: input.orderNo }, include: { agent: { include: { riskLevel: true } } } });
      if (!purchase) return { success: false, error: 'Order not found.' };
      if (Math.abs(purchase.amountCny - input.amountCny) > 0.01) return { success: false, error: 'Amount mismatch.' };

      // R3/R4 block
      const riskLevel = await prisma.riskLevel.findFirst({ where: { agents: { some: { id: purchase.agentId } } } });
      if (riskLevel && !riskLevel.availableForMVP) return { success: false, error: `R3/R4 agents cannot be purchased. Risk level: ${riskLevel.code}.` };

      const tradeNo = `mock_trade_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      const tx = await prisma.paymentTransaction.create({
        data: {
          purchaseId: purchase.id, orderNo: input.orderNo, provider: 'ALIPAY_SANDBOX', mode: 'sandbox',
          tradeNoMock: tradeNo, amountCny: input.amountCny, status: 'REDIRECT_PENDING',
          requestPayloadJson: JSON.stringify(input),
        },
      });

      return {
        success: true, transactionId: tx.id, tradeNoMock: tradeNo,
        paymentUrlMock: `https://openapi-sandbox.dl.alipaydev.com/gateway.do?app_id=mock_app&biz_content=mock&sign=mock_v0.5a`,
        qrCodeMock: `[QR_MOCK: alipay://sandbox/pay?tradeNo=${tradeNo}]`,
      };
    },

    async verifyNotifySignature(payload: Record<string, unknown>): Promise<VerifySignatureResult> {
      const sign = payload.sign as string || '';
      if (sign.startsWith('mock_')) return { verified: true, details: { method: 'RSA2_MOCK', sign_checked: true } };
      return { verified: false, error: 'Signature verification failed: invalid mock sign.', details: { method: 'RSA2_MOCK' } };
    },

    async processNotify(payload: Record<string, unknown>): Promise<NotifyResult> {
      const orderNo = payload.out_trade_no as string;
      const tradeNo = payload.trade_no as string;
      const signVerified = (payload.sign as string || '').startsWith('mock_');

      const event = await prisma.paymentEvent.create({
        data: {
          orderNo, provider: 'ALIPAY_SANDBOX', eventType: 'NOTIFY',
          eventPayloadJson: JSON.stringify(payload), signatureVerifiedMock: signVerified,
          status: signVerified ? 'VERIFIED' : 'REJECTED',
        },
      });

      if (!signVerified) return { processed: false, transactionStatus: 'FAILED', purchaseUpdated: false, grantActivated: false, error: 'Signature rejected.' };

      // Update transaction
      const tx = await prisma.paymentTransaction.findFirst({ where: { orderNo }, orderBy: { createdAt: 'desc' } });
      if (!tx) return { processed: false, transactionStatus: 'FAILED', purchaseUpdated: false, grantActivated: false, error: 'Transaction not found.' };
      await prisma.paymentTransaction.update({ where: { id: tx.id }, data: { status: 'PAID', tradeNoMock: tradeNo, paidAt: new Date() } });

      // Update purchase
      const purchase = await prisma.purchase.findUnique({ where: { orderNo }, include: { agent: { include: { riskLevel: true } } } });
      if (!purchase) return { processed: false, transactionStatus: 'FAILED', purchaseUpdated: false, grantActivated: false, error: 'Purchase not found.' };
      if (!purchase.agent.riskLevel.availableForMVP) return { processed: false, transactionStatus: 'FAILED', purchaseUpdated: false, grantActivated: false, error: 'R3/R4 blocked.' };

      await prisma.purchase.update({ where: { id: purchase.id }, data: { status: 'PAID', paidAt: new Date(), paymentProvider: 'ALIPAY_SANDBOX' } });

      // Activate download grant
      let grantActivated = false;
      const existingGrant = await prisma.downloadGrant.findUnique({ where: { purchaseId: purchase.id } });
      if (!existingGrant) {
        await prisma.downloadGrant.create({
          data: {
            purchaseId: purchase.id, userId: purchase.userId, agentId: purchase.agentId,
            packagePath: `storage/packages/${purchase.agent.slug}_v1.zip`, status: 'ACTIVE',
          },
        });
        grantActivated = true;
      } else if (existingGrant.status !== 'ACTIVE') {
        await prisma.downloadGrant.update({ where: { id: existingGrant.id }, data: { status: 'ACTIVE' } });
        grantActivated = true;
      }

      return { processed: true, transactionStatus: 'PAID', purchaseUpdated: true, grantActivated };
    },
  };
}
