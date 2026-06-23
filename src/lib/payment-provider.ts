// ─── Payment Provider Registry V0.5A ─────────────────────────
import type { PaymentProviderInterface, PaymentProvider } from './payment-types';
import { createAlipaySandboxMock } from './alipay-sandbox-mock';

const providers: Map<PaymentProvider, PaymentProviderInterface> = new Map();

export function getPaymentProvider(provider: PaymentProvider): PaymentProviderInterface {
  const cached = providers.get(provider);
  if (cached) return cached;

  switch (provider) {
    case 'ALIPAY_SANDBOX':
    case 'MOCK': {
      const p = createAlipaySandboxMock();
      providers.set(provider, p);
      return p;
    }
    default:
      throw new Error(`Payment provider "${provider}" is not implemented in V0.5A.`);
  }
}
