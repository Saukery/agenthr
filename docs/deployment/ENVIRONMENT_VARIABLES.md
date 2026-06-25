# Environment Variables

## Demo Deployment Variables

> These variables configure the demo deployment on Vercel + Neon.
> Never commit `.env` with real values.

---

## Variable Reference

| Variable | Local (Demo) | Neon (Deployed) | Required |
|----------|-------------|-----------------|----------|
| `DATABASE_URL` | `file:./dev.db` (SQLite) | `postgresql://...` (Neon) | Yes |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3100` | `https://getagenthr.com` | Yes |
| `AGENTHR_DEMO_MODE` | `true` | `true` | Yes |
| `AGENTHR_DEMO_ADMIN_ENABLED` | `false` | `false` | Yes |
| `RUNTIME_MODE` | `mock` | `mock` | Yes |
| `PAYMENT_MODE` | `mock` | `mock` | Yes |
| `AUTH_MODE` | `mock` | `mock` | Yes |

---

## Variable Details

### `DATABASE_URL`
- **Local:** `file:./dev.db` (SQLite, for development)
- **Neon:** `postgresql://user:password@ep-xxxx.aws.neon.tech/neondb?sslmode=require`
- Set in Vercel environment variables, never in committed `.env`
- See [NEON_DATABASE_PREP.md](./NEON_DATABASE_PREP.md) for migration details

### `NEXT_PUBLIC_SITE_URL`
- Public-facing URL of the deployed site
- Used for canonical URLs, OG tags, and absolute links
- **Local:** `http://localhost:3100`
- **Production:** `https://getagenthr.com`

### `AGENTHR_DEMO_MODE`
- When `true`, enables demo-only mode:
  - Shows demo banners and warnings
  - Disables real payment flows
  - Disables real LLM calls
  - Uses mock authentication only
- Must be `true` for demo deployment

### `AGENTHR_DEMO_ADMIN_ENABLED`
- When `false`, admin routes show warning and are not protected
- Must be `false` for demo unless admin protection is configured
- **DO NOT set to `true` on public demo without admin route protection**

### `RUNTIME_MODE`
- When `mock`, all LLM/agent runtime calls return mock data
- No real AI model keys needed
- Must be `mock` for demo

### `PAYMENT_MODE`
- When `mock`, all payment flows are simulated
- No real payment provider keys needed
- Must be `mock` for demo

### `AUTH_MODE`
- When `mock`, authentication uses demo accounts only
- No real password storage
- Must be `mock` for demo

---

## Security Rules

1. **Never commit `.env`** — it is (and must remain) in `.gitignore`
2. **Never paste real API keys** into any file that could be committed
3. **Never commit `prisma/dev.db`** — already in `.gitignore`
4. **Rotate keys immediately** if one is accidentally committed
5. **Use `.env.example`** for documenting required variables — never the real `.env`
6. **Production `.env`** should live in the deployment platform's secret store (Vercel Environment Variables), not in the repository
7. **Demo-only variables must stay at mock values** — changing `RUNTIME_MODE`, `PAYMENT_MODE`, or `AUTH_MODE` to non-mock values without proper security review is a red line

---

## Future Production Variables

When moving beyond demo, the following will be required (and must be stored in Vercel secrets, never in `.env`):

| Category | Variable | Purpose |
|----------|----------|---------|
| Auth | `AUTH_GITHUB_CLIENT_ID` | GitHub OAuth |
| Auth | `AUTH_GITHUB_CLIENT_SECRET` | GitHub OAuth secret |
| Auth | `AUTH_GOOGLE_CLIENT_ID` | Google OAuth |
| Auth | `AUTH_GOOGLE_CLIENT_SECRET` | Google OAuth secret |
| Auth | `NEXTAUTH_SECRET` | NextAuth encryption key |
| Auth | `NEXTAUTH_URL` | `https://getagenthr.com` |
| Payment | `ALIPAY_APP_ID` | Real Alipay app ID |
| Payment | `ALIPAY_APP_PRIVATE_KEY` | Real RSA private key |
| Payment | `ALIPAY_ALIPAY_PUBLIC_KEY` | Alipay's public key |
| Storage | `STORAGE_S3_BUCKET` | S3/R2 upload bucket |
| Storage | `STORAGE_S3_REGION` | Bucket region |
| LLM | `OPENAI_API_KEY` | OpenAI API key |
| LLM | `ANTHROPIC_API_KEY` | Anthropic API key |
| LLM | `AGENTHR_LLM_ENDPOINT` | Custom LLM endpoint |
| Deployment | `AGENTHR_BASE_URL` | `https://getagenthr.com` |

> **Red line:** Do not add any of the above to `.env` or commit them until production deployment is explicitly authorized.
