// ─── Payment State Machine V0.5A ─────────────────────────────
import type { PaymentTransactionStatus } from './payment-types';

interface Transition {
  from: PaymentTransactionStatus;
  to: PaymentTransactionStatus;
}

const ALLOWED_TRANSITIONS: Transition[] = [
  { from: 'CREATED', to: 'REDIRECT_PENDING' },
  { from: 'REDIRECT_PENDING', to: 'PAID' },
  { from: 'REDIRECT_PENDING', to: 'FAILED' },
  { from: 'REDIRECT_PENDING', to: 'CANCELLED' },
  { from: 'PAID', to: 'REFUNDED' },
  { from: 'FAILED', to: 'CREATED' }, // retry
  { from: 'CANCELLED', to: 'CREATED' }, // retry
];

const TERMINAL: PaymentTransactionStatus[] = ['PAID', 'REFUNDED'];

export function canTransition(from: PaymentTransactionStatus, to: PaymentTransactionStatus): boolean {
  return ALLOWED_TRANSITIONS.some((t) => t.from === from && t.to === to);
}

export function isTerminal(status: PaymentTransactionStatus): boolean {
  return TERMINAL.includes(status);
}

/** Purchase → PAID only via notify (never from return_url alone) */
export const PAYMENT_PRINCIPLES = {
  trustNotifyOnly: 'Return URL is for UX only. Payment success must be confirmed via notify_url.',
  neverTrustFrontend: 'POST /notify with verified signature is the only source of truth for PAID status.',
  R3R4Blocked: 'R3/R4 purchases must never transition to PAID.',
};
