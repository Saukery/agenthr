#!/usr/bin/env tsx
/**
 * AgentHR V0.5A Payment Sandbox Smoke Test
 * Calls payment libs directly (no HTTP).
 * Requires seeded dev database (pnpm db:seed).
 * Usage: pnpm smoke:payment
 */

import { PrismaClient } from '@prisma/client';
import { canTransition, isTerminal } from '../src/lib/payment-state-machine';
import { getPaymentProvider } from '../src/lib/payment-provider';
import type { PaymentTransactionStatus } from '../src/lib/payment-types';

const prisma = new PrismaClient();
let passed = 0;
let failed = 0;

function test(name: string, fn: () => boolean | Promise<boolean>) {
  try {
    const result = fn();
    if (result instanceof Promise) {
      result.then((ok) => {
        if (ok) { passed++; console.log(`  PASS  ${name}`); }
        else { failed++; console.log(`  FAIL  ${name}`); }
      }).catch((e: any) => {
        failed++; console.log(`  FAIL  ${name} — ${e.message || e}`);
      });
    } else {
      if (result) { passed++; console.log(`  PASS  ${name}`); }
      else { failed++; console.log(`  FAIL  ${name}`); }
    }
  } catch (e: any) {
    failed++; console.log(`  FAIL  ${name} — ${e.message || e}`);
  }
}

async function testAsync(name: string, fn: () => Promise<boolean>) {
  try {
    const ok = await fn();
    if (ok) { passed++; console.log(`  PASS  ${name}`); }
    else { failed++; console.log(`  FAIL  ${name}`); }
  } catch (e: any) {
    failed++; console.log(`  FAIL  ${name} — ${e.message || e}`);
  }
}

async function cleanupTestData(orderNos: string[]) {
  for (const orderNo of orderNos) {
    await prisma.paymentRefundMock.deleteMany({ where: { orderNo } }).catch(() => {});
    await prisma.paymentEvent.deleteMany({ where: { orderNo } }).catch(() => {});
    await prisma.paymentTransaction.deleteMany({ where: { orderNo } }).catch(() => {});
    // Also clean up any download grants and license keys for test purchases
    const purchases = await prisma.purchase.findMany({ where: { orderNo } });
    for (const p of purchases) {
      await prisma.downloadGrant.deleteMany({ where: { purchaseId: p.id } }).catch(() => {});
      await prisma.licenseKey.deleteMany({ where: { purchaseId: p.id } }).catch(() => {});
    }
    // Delete the test purchase
    await prisma.purchase.deleteMany({ where: { orderNo } }).catch(() => {});
  }
}

async function main() {
  console.log('\n===========================================');
  console.log('  AgentHR V0.5A Payment Sandbox Smoke Test');
  console.log('===========================================\n');

  // ─── Ensure seed data exists ───────────────────────────────
  const existingPurchase = await prisma.purchase.findUnique({ where: { orderNo: 'ORD-2026-0004' } });
  if (!existingPurchase) {
    console.log('  SKIP  Seed data not found. Run pnpm db:seed first.');
    process.exit(1);
  }

  // Clean up any leftover test data from previous runs
  await cleanupTestData(['ORD-TEST-PAYMENT-0001', 'ORD-TEST-R3-0001']);

  // ════════════════════════════════════════════════════════════
  // 1. State Machine Tests (pure functions — no DB)
  // ════════════════════════════════════════════════════════════

  console.log('── State Machine ──────────────────────────────');

  test('state machine allows CREATED → REDIRECT_PENDING', () =>
    canTransition('CREATED' as PaymentTransactionStatus, 'REDIRECT_PENDING' as PaymentTransactionStatus));
  test('state machine allows REDIRECT_PENDING → PAID', () =>
    canTransition('REDIRECT_PENDING' as PaymentTransactionStatus, 'PAID' as PaymentTransactionStatus));
  test('state machine allows REDIRECT_PENDING → FAILED', () =>
    canTransition('REDIRECT_PENDING' as PaymentTransactionStatus, 'FAILED' as PaymentTransactionStatus));
  test('state machine allows REDIRECT_PENDING → CANCELLED', () =>
    canTransition('REDIRECT_PENDING' as PaymentTransactionStatus, 'CANCELLED' as PaymentTransactionStatus));
  test('state machine allows PAID → REFUNDED', () =>
    canTransition('PAID' as PaymentTransactionStatus, 'REFUNDED' as PaymentTransactionStatus));
  test('state machine allows FAILED → CREATED (retry)', () =>
    canTransition('FAILED' as PaymentTransactionStatus, 'CREATED' as PaymentTransactionStatus));
  test('state machine allows CANCELLED → CREATED (retry)', () =>
    canTransition('CANCELLED' as PaymentTransactionStatus, 'CREATED' as PaymentTransactionStatus));

  test('state machine blocks PAID → CREATED', () =>
    !canTransition('PAID' as PaymentTransactionStatus, 'CREATED' as PaymentTransactionStatus));
  test('state machine blocks PAID → CANCELLED', () =>
    !canTransition('PAID' as PaymentTransactionStatus, 'CANCELLED' as PaymentTransactionStatus));
  test('state machine blocks PAID → REDIRECT_PENDING', () =>
    !canTransition('PAID' as PaymentTransactionStatus, 'REDIRECT_PENDING' as PaymentTransactionStatus));
  test('state machine blocks CREATED → PAID (jump)', () =>
    !canTransition('CREATED' as PaymentTransactionStatus, 'PAID' as PaymentTransactionStatus));
  test('state machine blocks CREATED → CANCELLED', () =>
    !canTransition('CREATED' as PaymentTransactionStatus, 'CANCELLED' as PaymentTransactionStatus));
  test('state machine blocks CREATED → FAILED', () =>
    !canTransition('CREATED' as PaymentTransactionStatus, 'FAILED' as PaymentTransactionStatus));

  test('isTerminal PAID → true', () => isTerminal('PAID' as PaymentTransactionStatus));
  test('isTerminal REFUNDED → true', () => isTerminal('REFUNDED' as PaymentTransactionStatus));
  test('isTerminal CREATED → false', () => !isTerminal('CREATED' as PaymentTransactionStatus));
  test('isTerminal REDIRECT_PENDING → false', () => !isTerminal('REDIRECT_PENDING' as PaymentTransactionStatus));

  // ════════════════════════════════════════════════════════════
  // 2. Provider Registry (pure — no DB)
  // ════════════════════════════════════════════════════════════

  console.log('\n── Provider Registry ──────────────────────────');

  let provider: ReturnType<typeof getPaymentProvider>;

  test('getPaymentProvider ALIPAY_SANDBOX returns provider', () => {
    provider = getPaymentProvider('ALIPAY_SANDBOX');
    return provider !== null && typeof provider.createPayment === 'function';
  });

  test('getPaymentProvider MOCK returns provider', () => {
    const p = getPaymentProvider('MOCK');
    return p !== null && typeof p.createPayment === 'function';
  });

  test('getPaymentProvider returns cached instance', () => {
    const p1 = getPaymentProvider('ALIPAY_SANDBOX');
    const p2 = getPaymentProvider('ALIPAY_SANDBOX');
    return p1 === p2;
  });

  test('getPaymentProvider unknown provider throws', () => {
    try {
      getPaymentProvider('UNKNOWN' as any);
      return false;
    } catch {
      return true;
    }
  });

  // ════════════════════════════════════════════════════════════
  // 3. createPayment Tests
  // ════════════════════════════════════════════════════════════

  console.log('\n── createPayment ──────────────────────────────');

  await testAsync('createPayment with valid order → success', async () => {
    const r = await provider.createPayment({ orderNo: 'ORD-2026-0004', amountCny: 299.00 });
    return r.success === true && !!r.transactionId && !!r.tradeNoMock && !!r.paymentUrlMock;
  });

  await testAsync('createPayment with wrong amount → fail', async () => {
    const r = await provider.createPayment({ orderNo: 'ORD-2026-0004', amountCny: 1.00 });
    return r.success === false && r.error === 'Amount mismatch.';
  });

  await testAsync('createPayment with non-existent order → fail', async () => {
    const r = await provider.createPayment({ orderNo: 'ORD-NONEXISTENT', amountCny: 99.00 });
    return r.success === false && r.error === 'Order not found.';
  });

  await testAsync('createPayment creates Transaction with REDIRECT_PENDING status', async () => {
    const tx = await prisma.paymentTransaction.findFirst({
      where: { orderNo: 'ORD-2026-0004', status: 'REDIRECT_PENDING' },
      orderBy: { createdAt: 'desc' },
    });
    return tx !== null && tx.amountCny === 299.00 && tx.provider === 'ALIPAY_SANDBOX';
  });

  // ════════════════════════════════════════════════════════════
  // 4. verifyNotifySignature Tests
  // ════════════════════════════════════════════════════════════

  console.log('\n── verifyNotifySignature ──────────────────────');

  await testAsync('verifyNotifySignature with mock_ sign → verified', async () => {
    const r = await provider.verifyNotifySignature({ sign: 'mock_sign_abc123' });
    return r.verified === true;
  });

  await testAsync('verifyNotifySignature with bad sign → rejected', async () => {
    const r = await provider.verifyNotifySignature({ sign: 'bad_sign' });
    return r.verified === false;
  });

  await testAsync('verifyNotifySignature with empty sign → rejected', async () => {
    const r = await provider.verifyNotifySignature({ sign: '' });
    return r.verified === false;
  });

  await testAsync('verifyNotifySignature without sign field → rejected', async () => {
    const r = await provider.verifyNotifySignature({ random_field: 'value' });
    return r.verified === false;
  });

  // ════════════════════════════════════════════════════════════
  // 5. processNotify Tests
  // ════════════════════════════════════════════════════════════

  console.log('\n── processNotify ──────────────────────────────');

  // Capture transaction ID before processNotify
  const txBefore = await prisma.paymentTransaction.findFirst({
    where: { orderNo: 'ORD-2026-0004', status: 'REDIRECT_PENDING' },
    orderBy: { createdAt: 'desc' },
  });
  const transactionId = txBefore?.id || '';

  await testAsync('processNotify with mock_ sign → processed=true', async () => {
    const r = await provider.processNotify({
      out_trade_no: 'ORD-2026-0004',
      trade_no: 'mock_trade_smoke_001',
      sign: 'mock_sign_verified',
      total_amount: '299.00',
    });
    return r.processed === true;
  });

  await testAsync('processNotify with mock_ sign → transaction PAID', async () => {
    const tx = await prisma.paymentTransaction.findUnique({ where: { id: transactionId } });
    return tx?.status === 'PAID' && tx?.tradeNoMock === 'mock_trade_smoke_001' && tx?.paidAt !== null;
  });

  await testAsync('processNotify with mock_ sign → purchase PAID', async () => {
    const purchase = await prisma.purchase.findUnique({ where: { orderNo: 'ORD-2026-0004' } });
    return purchase?.status === 'PAID' && purchase?.paidAt !== null && purchase?.paymentProvider === 'ALIPAY_SANDBOX';
  });

  await testAsync('processNotify with mock_ sign → downloadGrant activated', async () => {
    const purchase = await prisma.purchase.findUnique({ where: { orderNo: 'ORD-2026-0004' } });
    if (!purchase) return false;
    const grant = await prisma.downloadGrant.findUnique({ where: { purchaseId: purchase.id } });
    return grant !== null && grant.status === 'ACTIVE' && grant.agentId === purchase.agentId;
  });

  await testAsync('processNotify with mock_ sign → PaymentEvent VERIFIED', async () => {
    const event = await prisma.paymentEvent.findFirst({
      where: { orderNo: 'ORD-2026-0004', eventType: 'NOTIFY' },
      orderBy: { createdAt: 'desc' },
    });
    return event !== null && event.status === 'VERIFIED' && event.signatureVerifiedMock === true;
  });

  await testAsync('processNotify with bad sign → rejected', async () => {
    // Create a fresh purchase + transaction for this test
    const agentDevops = await prisma.agent.findUnique({ where: { slug: 'devops-automator' } });
    const mockUser = await prisma.mockUser.findFirst();
    if (!agentDevops || !mockUser) return false;

    const testPurchase = await prisma.purchase.create({
      data: {
        userId: mockUser.id,
        agentId: agentDevops.id,
        orderNo: 'ORD-TEST-PAYMENT-0001',
        amountCny: 150.00,
        currency: 'CNY',
        status: 'PENDING',
        paymentMode: 'sandbox',
      },
    });

    // Create a transaction for it
    await prisma.paymentTransaction.create({
      data: {
        purchaseId: testPurchase.id,
        orderNo: testPurchase.orderNo,
        provider: 'ALIPAY_SANDBOX',
        mode: 'sandbox',
        tradeNoMock: 'mock_trade_badsign',
        amountCny: 150.00,
        status: 'REDIRECT_PENDING',
      },
    });

    const r = await provider.processNotify({
      out_trade_no: 'ORD-TEST-PAYMENT-0001',
      trade_no: 'mock_trade_badsign',
      sign: 'BAD_SIGN',
      total_amount: '150.00',
    });
    return r.processed === false && r.transactionStatus === 'FAILED';
  });

  await testAsync('processNotify with bad sign → PaymentEvent REJECTED', async () => {
    const event = await prisma.paymentEvent.findFirst({
      where: { orderNo: 'ORD-TEST-PAYMENT-0001', eventType: 'NOTIFY' },
      orderBy: { createdAt: 'desc' },
    });
    return event !== null && event.status === 'REJECTED' && event.signatureVerifiedMock === false;
  });

  // ════════════════════════════════════════════════════════════
  // 6. R3/R4 Payment Blocking Tests
  // ════════════════════════════════════════════════════════════

  console.log('\n── R3/R4 Payment Blocking ────────────────────');

  await testAsync('createPayment for R3 agent → blocked', async () => {
    // Create a purchase for an R3 agent (contract-analyzer)
    const agentR3 = await prisma.agent.findUnique({ where: { slug: 'contract-analyzer' } });
    const mockUser = await prisma.mockUser.findFirst();
    if (!agentR3 || !mockUser) return false;

    const r3Purchase = await prisma.purchase.create({
      data: {
        userId: mockUser.id,
        agentId: agentR3.id,
        orderNo: 'ORD-TEST-R3-0001',
        amountCny: 100.00,
        currency: 'CNY',
        status: 'PENDING',
        paymentMode: 'mock',
      },
    });

    const r = await provider.createPayment({ orderNo: 'ORD-TEST-R3-0001', amountCny: 100.00 });
    return r.success === false && r.error?.includes('R3');
  });

  await testAsync('createPayment for R4 agent → blocked', async () => {
    const agentR4 = await prisma.agent.findUnique({ where: { slug: 'patient-triage-assist' } });
    const mockUser = await prisma.mockUser.findFirst();
    if (!agentR4 || !mockUser) return false;

    const r4Purchase = await prisma.purchase.create({
      data: {
        userId: mockUser.id,
        agentId: agentR4.id,
        orderNo: 'ORD-TEST-R4-0001',
        amountCny: 100.00,
        currency: 'CNY',
        status: 'PENDING',
        paymentMode: 'mock',
      },
    });

    const r = await provider.createPayment({ orderNo: 'ORD-TEST-R4-0001', amountCny: 100.00 });
    return r.success === false && r.error?.includes('R4');
  });

  // ════════════════════════════════════════════════════════════
  // Summary
  // ════════════════════════════════════════════════════════════

  // Clean up temporary test data (leave ORD-2026-0004 as-is since processNotify completed it)
  await cleanupTestData(['ORD-TEST-PAYMENT-0001', 'ORD-TEST-R3-0001', 'ORD-TEST-R4-0001']);

  console.log(`\n  ────────────────────────────────`);
  console.log(`  Passed: ${passed}  Failed: ${failed}`);
  if (failed > 0) {
    console.log(`  ❌ Some tests failed — see details above.`);
  } else {
    console.log(`  ✅ All payment sandbox smoke tests passed.`);
  }
  console.log(`  ────────────────────────────────\n`);

  await prisma.$disconnect();
  process.exit(failed > 0 ? 1 : 0);
}

main();
