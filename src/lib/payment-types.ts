// ─── Payment Provider Types V0.5A ────────────────────────────

export type PaymentProvider = 'MOCK' | 'ALIPAY_SANDBOX' | 'WECHAT_PAY_FUTURE' | 'BALANCE_FUTURE';
export type PaymentMode = 'mock' | 'sandbox' | 'production';
export type PaymentTransactionStatus = 'CREATED' | 'REDIRECT_PENDING' | 'PAID' | 'FAILED' | 'CANCELLED' | 'REFUNDED';
export type PaymentEventType = 'RETURN' | 'NOTIFY' | 'MANUAL_SYNC' | 'REFUND_NOTIFY';
export type PaymentEventStatus = 'RECEIVED' | 'VERIFIED' | 'REJECTED' | 'PROCESSED';

export interface CreatePaymentInput {
  orderNo: string;
  amountCny: number;
  returnUrl?: string;
  notifyUrl?: string;
}

export interface CreatePaymentResult {
  success: boolean;
  transactionId?: string;
  tradeNoMock?: string;
  paymentUrlMock?: string;
  qrCodeMock?: string;
  error?: string;
}

export interface VerifySignatureResult {
  verified: boolean;
  error?: string;
  details?: Record<string, unknown>;
}

export interface NotifyResult {
  processed: boolean;
  transactionStatus: PaymentTransactionStatus;
  purchaseUpdated: boolean;
  grantActivated: boolean;
  error?: string;
}

export interface PaymentProviderInterface {
  createPayment(input: CreatePaymentInput): Promise<CreatePaymentResult>;
  verifyNotifySignature(payload: Record<string, unknown>): Promise<VerifySignatureResult>;
  processNotify(payload: Record<string, unknown>): Promise<NotifyResult>;
}
