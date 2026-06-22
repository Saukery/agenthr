# Alipay Sandbox Integration Plan — AgentHR V0.4

## Status
**V0.3: Mock Only.** No real Alipay integration. All purchases are mock with no real transactions.

## V0.4 Target
Integrate Alipay Sandbox for real payment simulation before production launch.

## Alipay Integration Flow

```
AgentHR Frontend ──→ AgentHR Backend ──→ Alipay Sandbox Gateway
     │                      │                      │
     │ 1. Select agent      │ 2. Create order      │ 3. page.pay
     │ 4. Redirect to Alipay│ ←─────────────────── │
     │                      │ 5. notify_url        │ ← Alipay callback
     │                      │ 6. Verify signature  │
     │ 7. Show result       │ 8. Update order      │
```

## Required Alipay Configuration

### Application Setup
1. Register at [open.alipay.com](https://open.alipay.com)
2. Create application → Get `app_id`
3. Generate application key pair:
   - Application private key (stored server-side, NEVER in git)
   - Application public key (uploaded to Alipay)
4. Download Alipay public key from Alipay dashboard

### Sandbox Gateway
```
https://openapi-sandbox.dl.alipaydev.com/gateway.do
```

### Required Parameters for `alipay.trade.page.pay`

| Parameter | Source | Storage |
|-----------|--------|---------|
| app_id | Alipay dashboard | Environment variable |
| method | `alipay.trade.page.pay` | Hardcoded |
| charset | `utf-8` | Hardcoded |
| sign_type | `RSA2` | Hardcoded |
| sign | Generated from private key | Runtime only |
| timestamp | Current time | Runtime |
| version | `1.0` | Hardcoded |
| notify_url | Your server endpoint | Environment variable |
| return_url | Frontend success page | Environment variable |
| biz_content | Order JSON (out_trade_no, total_amount, subject, product_code) | Runtime |
| format | `JSON` | Hardcoded |

### Environment Variables (.env.example)

```bash
# Alipay Sandbox Configuration
ALIPAY_APP_ID=sandbox_xxxxxxxxxx
ALIPAY_GATEWAY=https://openapi-sandbox.dl.alipaydev.com/gateway.do
ALIPAY_NOTIFY_URL=https://your-domain.com/api/alipay/notify
ALIPAY_RETURN_URL=https://your-domain.com/checkout/success
ALIPAY_CHARSET=utf-8
ALIPAY_SIGN_TYPE=RSA2

# Keys — NEVER commit these files to git
ALIPAY_PRIVATE_KEY_PATH=/path/to/private_key.pem
ALIPAY_PUBLIC_KEY_PATH=/path/to/alipay_public_key.pem
```

## Security Requirements

### Key Management
1. **NEVER commit private keys to git** — add to `.gitignore`:
   ```
   *.pem
   *.key
   private_key.*
   ```
2. Store keys outside the project directory
3. Use environment variables for key paths only
4. `.env` must be in `.gitignore`; commit only `.env.example`

### Callback Verification
1. Always verify Alipay notify signatures using Alipay public key
2. Never trust `return_url` parameters alone — the real order status comes from `notify_url`
3. Verify `notify_id` by calling Alipay's notification verification API
4. Check `total_amount` matches the order amount
5. Check `app_id` matches your configured app_id
6. Check `out_trade_no` matches an existing order in your system
7. Handle duplicate notifications (idempotency)

### Order State Machine
```
PENDING ──→ PAID (after notify_url verification)
  │
  ├──→ CANCELLED (timeout or user cancel)
  └──→ REFUNDED (after refund processed)
```

### Frontend Security
1. Never expose private keys in frontend code
2. Never construct sign in frontend
3. Order status must be retrieved from backend, not trusted from URL params
4. The `/checkout/[agent]/success` page should verify order status with backend before showing success

## Implementation Checklist for V0.4

- [ ] Create `.env.example` with all required variables (no real values)
- [ ] Add Alipay SDK dependency (`alipay-sdk` or `alipay-sdk-nodejs`)
- [ ] Implement backend API route: `POST /api/alipay/create-order`
- [ ] Implement backend API route: `POST /api/alipay/notify` (callback verification)
- [ ] Implement backend API route: `GET /api/orders/[orderNo]/status`
- [ ] Update Purchase model with real payment fields (transaction_id, payment_time)
- [ ] Update /checkout/[agent] to call real Alipay page.pay
- [ ] Update /checkout/[agent]/success to verify order status from API
- [ ] Add rate limiting on payment endpoints
- [ ] Add payment logging and audit trail
- [ ] Test with Alipay Sandbox test accounts
- [ ] Document sandbox testing procedure

## References
- Alipay Open API: https://opendocs.alipay.com/open/270/105899
- Sandbox Environment: https://opendocs.alipay.com/open/200/105311
- Signature Generation: https://opendocs.alipay.com/open/291/105971
- Asynchronous Notification: https://opendocs.alipay.com/open/270/105902
