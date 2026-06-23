# Alipay Sandbox Preparation — AgentHR V0.5A

## Status

**V0.5A: Mock Only (extended from V0.3/V0.4).** All payment flows use mock signature verification (`mock_` prefix). No real Alipay sandbox credentials have been configured. This document details what is needed to move from mock to real sandbox testing.

## Current Mock Behavior

| Feature | Implementation | Production Readiness |
|---------|---------------|---------------------|
| createPayment | Returns mock URL + QR code | Not production |
| verifyNotifySignature | Checks `sign.startsWith('mock_')` | Not production |
| processNotify | Mock_ sign → VERIFIED, sets PAID state | Not production |
| Payment provider | ALIPAY_SANDBOX / MOCK both use same mock | Not production |
| Key management | No real keys in project | Correct (keys never in git) |
| Signature algorithm | RSA2_MOCK stub | Not production |

## Sandbox Prep Checklist

### Application Registration

- [ ] Register account at [open.alipay.com](https://open.alipay.com)
- [ ] Create a sandbox application in the Alipay Open Platform sandbox environment
- [ ] Obtain sandbox `app_id` (starts with `202100...`)
- [ ] Enable `alipay.trade.page.pay` product for the sandbox app

### Key Generation

- [ ] Generate RSA2 (SHA-256withRSA) key pair:
  ```bash
  # Generate 2048-bit RSA private key
  openssl genpkey -algorithm RSA -out private_key.pem -pkeyopt rsa_keygen_bits:2048

  # Extract public key
  openssl pkey -in private_key.pem -pubout -out public_key.pem
  ```
- [ ] Upload application public key to Alipay Open Platform sandbox dashboard
- [ ] Download Alipay public key from sandbox dashboard (`alipay_public_key.pem`)

### Key Storage (NEVER commit to git)

- [ ] Store `private_key.pem` and `alipay_public_key.pem` outside the project directory
- [ ] Set key paths in environment variables only
- [ ] Ensure `.gitignore` blocks `*.pem`, `*.key`, `private_key.*`
- [ ] `.env` is already in `.gitignore`; only `.env.example` is committed

### Endpoint Preparation

- [ ] Determine public-facing `notify_url` (e.g., `https://your-domain.com/api/alipay/notify`)
  - Must be HTTPS in production; HTTP allowed in sandbox
  - Must be accessible from Alipay servers (no localhost)
  - Use tools like ngrok for local sandbox testing
- [ ] Determine `return_url` (e.g., `https://your-domain.com/checkout/success`)
  - User-facing redirect after Alipay payment completion
  - Should call backend to verify actual payment status

## .env.example Fields

```bash
# ─── Alipay Sandbox (V0.5A → V0.6) ──────────────────────────
# Application ID from Alipay Open Platform sandbox
ALIPAY_APP_ID=sandbox_app_id_placeholder

# Sandbox gateway (NOT production)
ALIPAY_GATEWAY=https://openapi-sandbox.dl.alipaydev.com/gateway.do

# Callback URLs — must be publicly reachable for sandbox testing
# Use ngrok or similar for local dev: https://your-ngrok.ngrok.dev/api/alipay/notify
ALIPAY_NOTIFY_URL=https://your-domain.com/api/alipay/notify
ALIPAY_RETURN_URL=https://your-domain.com/checkout/success

# Encoding and signature (DO NOT change these)
ALIPAY_CHARSET=utf-8
ALIPAY_SIGN_TYPE=RSA2

# Key file paths — store PEM files OUTSIDE project directory
ALIPAY_PRIVATE_KEY_PATH=/path/to/private_key.pem
ALIPAY_PUBLIC_KEY_PATH=/path/to/alipay_public_key.pem
```

## return_url vs notify_url

| Aspect | return_url | notify_url |
|--------|-----------|------------|
| Direction | Alipay → Browser (redirect) | Alipay → Server (POST) |
| Trigger | User completes payment | Payment status changes |
| Trust level | **Low** — can be spoofed | **High** — verified by signature |
| Use in V0.5A | Show success page UX only | Update order status to PAID |
| Retry | No retry | Alipay retries up to 7 times |
| Security | Never trust alone | Always verify signature first |

**Golden rule:** `return_url` is for UX. `notify_url` is for truth.

## Signature Verification Principles

### How Alipay Signatures Work

1. Alipay signs notify payload with its private key
2. Your server verifies using Alipay public key (downloaded from dashboard)
3. Verification uses RSA2 (SHA-256withRSA)
4. Signed fields include: `app_id`, `charset`, `timestamp`, `total_amount`, `out_trade_no`, `trade_no`, `trade_status`, `sign`

### V0.5A Mock vs V0.6 Real

| Aspect | V0.5A Mock | V0.6 Real |
|--------|-----------|-----------|
| Sign check | `startsWith('mock_')` | RSA2 verification using Alipay public key |
| Key needed | None | Alipay public key file |
| Library | None | `alipay-sdk` or crypto built-in |
| notify_id check | Skipped | Verify notify_id via API call |

### V0.6 Implementation Steps for Signature Verification

```typescript
// Pseudocode for V0.6 real signature verification
import crypto from 'crypto';

function verifyAlipaySign(payload: Record<string, unknown>, alipayPublicKey: string): boolean {
  const sign = payload.sign as string;
  const signType = (payload.sign_type as string) || 'RSA2';

  // 1. Remove sign and sign_type from payload
  const sortedParams = Object.entries(payload)
    .filter(([k]) => k !== 'sign' && k !== 'sign_type')
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join('&');

  // 2. Verify with Alipay public key
  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(sortedParams, 'utf8');
  return verifier.verify(alipayPublicKey, sign, 'base64');
}
```

### Additional Security Checks (V0.6)

- [ ] Verify `out_trade_no` matches an existing order in your database
- [ ] Verify `total_amount` matches the order amount (within tolerance)
- [ ] Verify `app_id` matches your configured app ID
- [ ] Verify `seller_id` matches your Alipay seller ID
- [ ] Check for duplicate notify (idempotency key by `trade_no`)
- [ ] Reject notifications where `trade_status` is not `TRADE_SUCCESS`

## Keys Never in Git — Enforcement

```
# .gitignore entries required
*.pem
*.key
*.p12
*.pfx
private_key.*
alipay_*.pem
.env
```

**Verification:**
```bash
# Check no keys have leaked
git ls-files | grep -E '\.(pem|key|p12|pfx)$'
# Should return nothing
```

## V0.6 Real Integration Steps

1. **Week 1:** Set up Alipay sandbox application, generate keys, configure endpoints
2. **Week 2:** Replace `startsWith('mock_')` with real RSA2 signature verification using `node:crypto`
3. **Week 3:** Implement `alipay.trade.page.pay` form generation (redirect user to Alipay)
4. **Week 4:** Implement notify handler with full signature verification, idempotency, and security checks
5. **Week 5:** End-to-end sandbox testing with Alipay sandbox test accounts
6. **Week 6:** Security audit, rate limiting, logging, error handling polish

## Risk

- **Signature verification flaws** are the highest risk: an attacker forging notify calls could mark unpaid orders as PAID
- Always verify the Alipay notify_id with the verification API endpoint
- Never trust data from return_url alone — it can be called by anyone

## References

- Alipay Open Platform: https://open.alipay.com
- Sandbox docs: https://opendocs.alipay.com/open/200/105311
- Signature mechanism: https://opendocs.alipay.com/open/291/105971
- Notify mechanism: https://opendocs.alipay.com/open/270/105902
- RSA verification: https://opendocs.alipay.com/open/291/106119
