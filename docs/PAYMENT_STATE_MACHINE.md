# Payment State Machine — AgentHR V0.5A

## Overview

The payment system uses three stateful models. Each has its own lifecycle, and together they form the complete payment flow.

## Purchase States

```mermaid
stateDiagram-v2
    [*] --> PENDING : Order created
    PENDING --> PAID : Notify verified
    PENDING --> CANCELLED : User cancel / timeout
    PAID --> REFUNDED : Refund processed
    REFUNDED --> [*]
```

| State | Meaning | Terminal |
|-------|---------|----------|
| `PENDING` | Awaiting payment | No |
| `PAID` | Payment confirmed via notify | Yes |
| `CANCELLED` | Order cancelled before payment | No |
| `REFUNDED` | Payment refunded | Yes |

## PaymentTransaction States

```mermaid
stateDiagram-v2
    [*] --> CREATED : Record created
    CREATED --> REDIRECT_PENDING : User sent to Alipay
    REDIRECT_PENDING --> PAID : Notify verified
    REDIRECT_PENDING --> FAILED : Payment failed
    REDIRECT_PENDING --> CANCELLED : User cancelled
    PAID --> REFUNDED : Refund processed
    FAILED --> CREATED : Retry
    CANCELLED --> CREATED : Retry
```

**State transition rules (enforced in `src/lib/payment-state-machine.ts`):**

| From | To | Allowed | Condition |
|------|----|---------|-----------|
| CREATED | REDIRECT_PENDING | Yes | User redirected to payment gateway |
| REDIRECT_PENDING | PAID | Yes | Notify received and signature verified |
| REDIRECT_PENDING | FAILED | Yes | Payment failed / gateway error |
| REDIRECT_PENDING | CANCELLED | Yes | User cancelled before completing |
| PAID | REFUNDED | Yes | Refund processed |
| FAILED | CREATED | Yes | Retry payment |
| CANCELLED | CREATED | Yes | Retry payment |
| CREATED | PAID | **No** | Must go through REDIRECT_PENDING |
| CREATED | CANCELLED | **No** | Not allowed until redirect initiated |
| CREATED | FAILED | **No** | Not allowed until redirect initiated |
| PAID | CREATED | **No** | Terminal state |
| PAID | CANCELLED | **No** | Must refund instead |
| PAID | REDIRECT_PENDING | **No** | Already paid |
| FAILED | REDIRECT_PENDING | **No** | Must go through CREATED → retry |
| REFUNDED | any | **No** | Terminal state |

Terminal states: `PAID`, `REFUNDED`

## PaymentEvent States

```mermaid
stateDiagram-v2
    [*] --> RECEIVED : Event received
    RECEIVED --> VERIFIED : Signature matches
    RECEIVED --> REJECTED : Signature fails
    VERIFIED --> PROCESSED : Transaction updated
    REJECTED --> [*] : Logged + ignored
    PROCESSED --> [*]
```

| State | Meaning |
|-------|---------|
| `RECEIVED` | Raw event received (from return_url or notify_url) |
| `VERIFIED` | Signature verified successfully |
| `REJECTED` | Signature verification failed |
| `PROCESSED` | Transaction and purchase updated based on event |

**Event types:**
- `RETURN` — User redirected back from Alipay (return_url). Only for UX. Never trusted for payment confirmation.
- `NOTIFY` — Server-side notification from Alipay (notify_url). This is the source of truth.
- `MANUAL_SYNC` — Admin manually syncs order status.
- `REFUND_NOTIFY` — Refund status notification.

## DownloadGrant Activation Conditions

A DownloadGrant is activated when:
1. A `processNotify` call succeeds (signature verified)
2. The PaymentTransaction transitions to `PAID`
3. The Purchase transitions to `PAID`
4. No existing ACTIVE grant exists for this purchase

If a grant already exists but is not ACTIVE, it is reactivated. If a grant already exists and is ACTIVE, it is left as-is (idempotent).

Once activated, the user can download the agent package at `grant.packagePath`.

## R3/R4 Blocking

R3 and R4 agents have `availableForMVP: false` in the `RiskLevel` model. The payment system enforces this at two points:

### 1. createPayment
```
createPayment(input)
  → Find purchase by orderNo
  → Amount mismatch? → Fail
  → R3/R4 agent? → Fail with "R3/R4 agents cannot be purchased"
  → OK → Create PaymentTransaction (REDIRECT_PENDING)
```

### 2. processNotify
```
processNotify(payload)
  → Verify signature
  → Find transaction → Update to PAID
  → Find purchase → Check agent risk level
  → R3/R4 agent? → Fail with "R3/R4 blocked"
  → OK → Update purchase to PAID → Activate DownloadGrant
```

The check exists in both places because:
- `createPayment` blocks the attempt before redirect (clean UX)
- `processNotify` catches edge cases where a purchase's risk level changed between redirect and notify

## Refund (Mock)

V0.5A includes a `PaymentRefundMock` model but no automated refund flow. Refund is tracked through:

```typescript
interface PaymentRefundMock {
  id: string;
  transactionId: string;
  orderNo: string;
  amountCny: number;
  reason?: string;
  status: 'CREATED' | 'PROCESSED' | 'FAILED';
}
```

**Refund flow (planned for V0.6):**
1. Admin initiates refund via dashboard
2. Record created in `PaymentRefundMock` (status: CREATED)
3. Call Alipay refund API with original `trade_no`
4. On success: update Transaction to REFUNDED, Purchase to REFUNDED, deactivate DownloadGrant
5. On success: update PaymentRefundMock to PROCESSED
6. On failure: update PaymentRefundMock to FAILED

In V0.5A, refund is mock-only. The status fields exist but no automated processing.

## State Transition Diagram (Complete)

```
Purchase          PaymentTransaction     PaymentEvent      DownloadGrant
────────────────────────────────────────────────────────────────────────
PENDING           -                      -                 -
  │                 │                      │                 │
  │ (createPayment)│                      │                 │
  │               CREATED                 │                 │
  │                 │                      │                 │
  │ (redirect)     │                      │                 │
  │               REDIRECT_PENDING         │                 │
  │                 │                      │                 │
  │ (notify)       │                      │                 │
  │                 ├─────────────────────┤ NOTIFY RECEIVED  │
  │                 │                      │                 │
  │                 │              ┌──────┤ VERIFIED ────────┤
  │                 │              │      │                 │
  │               PAID ◄─────────────     │               ACTIVE
  │                 │                      │                 │
PAID ◄───────────────                      │                 │
  │                 │                      │                 │
  │ (refund)        │                      │                 │
  │               REFUNDED                REFUND_NOTIFY    INACTIVE
REFUNDED
```

## Code Reference

- State machine logic: `src/lib/payment-state-machine.ts`
- Payment types: `src/lib/payment-types.ts`
- Provider implementation: `src/lib/alipay-sandbox-mock.ts`
- Provider registry: `src/lib/payment-provider.ts`
- Smoke test: `scripts/smoke-payment-sandbox.ts`
