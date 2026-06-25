# Environment Variables

## Reference: `.env.example`

See `.env.example` at project root for the canonical list of all environment variables with sample values.

---

## Required Variables (Demo Mode)

| Variable | Description | Demo Value |
|----------|-------------|------------|
| `DATABASE_URL` | Database connection string | `file:./dev.db` (SQLite for demo) |
| `AGENTHR_BASE_URL` | Base URL of the deployed instance | `http://localhost:3100` (dev) |
| `AGENTHR_DEV_PORT` | Port for Next.js dev server | `3100` |

## Mock Mode Variables

These must be set exactly as shown for the demo to run in mock mode:

| Variable | Required Value | Purpose |
|----------|---------------|---------|
| `RUNTIME_MODE` | `mock` | Disables real LLM calls, replaces with static data |
| `PAYMENT_MODE` | `mock` | Disables real payment processing, simulates all transactions |
| `AUTH_MODE` | `mock` | Disables real OAuth, allows any email/password login |

## Alipay Sandbox Placeholders (No Real Keys)

These are placeholders for Alipay sandbox testing. Do not put real Alipay keys here.

```bash
# Alipay Sandbox (MOCK — do not use real keys)
ALIPAY_APP_ID=           # Sandbox app ID only — never real
ALIPAY_APP_PRIVATE_KEY=  # Sandbox private key only
ALIPAY_ALIPAY_PUBLIC_KEY= # Sandbox public key only
ALIPAY_GATEWAY_URL=https://openapi-sandbox.dl.alipaydev.com/gateway.do
```

> **RED LINE:** Never commit `.env` with real Alipay keys. If you paste a key, delete it from the file before committing.

---

## Production (Future)

When moving to production, the following would be required:

| Category | Variable | Example |
|----------|----------|---------|
| Database | `DATABASE_URL` | `postgresql://user:pass@host:5432/agenthr` |
| Auth | `AUTH_GITHUB_CLIENT_ID` | `github_xxx` |
| Auth | `AUTH_GITHUB_CLIENT_SECRET` | `ghs_xxx` |
| Auth | `AUTH_GOOGLE_CLIENT_ID` | `google_xxx` |
| Auth | `AUTH_GOOGLE_CLIENT_SECRET` | `google_secret` |
| Auth | `NEXTAUTH_SECRET` | `openssl rand -base64 32` |
| Auth | `NEXTAUTH_URL` | `https://getagenthr.com` |
| Payment | `ALIPAY_APP_ID` | Real Alipay app ID |
| Payment | `ALIPAY_APP_PRIVATE_KEY` | Real RSA key |
| Payment | `ALIPAY_ALIPAY_PUBLIC_KEY` | Alipay's public key |
| Storage | `STORAGE_S3_BUCKET` | `agenthr-uploads` |
| Storage | `STORAGE_S3_REGION` | `ap-east-1` |
| LLM | `OPENAI_API_KEY` | `sk-...` |
| LLM | `ANTHROPIC_API_KEY` | `sk-ant-...` |
| Deployment | `AGENTHR_BASE_URL` | `https://getagenthr.com` |

## Security Rules

1. **Never commit `.env`** — it is (and must remain) in `.gitignore`
2. **Never paste real API keys** into any file that could be committed
3. **Rotate keys immediately** if one is accidentally committed
4. **Use `.env.example`** for documenting required variables — never the real `.env`
5. **Production `.env`** should live in the deployment platform's secret store (Vercel Environment Variables, Railway Variables), not in the repository
