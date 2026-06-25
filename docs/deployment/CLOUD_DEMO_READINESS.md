# Cloud Demo Readiness

> Status: V0.9 local demo — NOT production ready
> This document details the path from local demo to cloud-hosted preview/demo environment.

---

## Current State

- Everything runs on `localhost:3100`
- SQLite database (`prisma/dev.db`)
- Mock payment, mock auth, mock LLM
- No public URL, no DNS, no HTTPS

## Recommended Platform: Vercel Hobby (Free Tier)

| Feature | Vercel Hobby | Railway (alternative) | Render (alternative) |
|---------|-------------|----------------------|---------------------|
| Cost | Free | $5–20/mo | Free tier available |
| Next.js support | Native | Manual Dockerfile | Manual Dockerfile |
| Serverless functions | ~100h/mo free | Always-on $5+ | $0.007/h after free |
| HTTPS | Auto | Auto | Auto |
| Preview URLs | Auto per branch | Manual | Manual |
| Team collaboration | 1 seat | Unlimited | Unlimited |

**Recommendation:** Start with Vercel Hobby for the demo/preview environment. Move to Railway or Render if serverless function minutes are insufficient for demo traffic.

## DNS: getagenthr.com

> Prerequisite: Domain must be registered (Namecheap, Cloudflare, etc.)

### Option A: Vercel (Recommended)

1. Add domain in Vercel Dashboard → Project → Settings → Domains → `getagenthr.com`
2. Vercel provides different CNAME targets for apex vs www:
   - For apex (`getagenthr.com`): Configure DNS with a CNAME/ALIAS record pointing to `cname.vercel-dns.com`
   - For `www.getagenthr.com`: CNAME record pointing to `cname.vercel-dns.com`
3. Vercel auto-provisions SSL (Let's Encrypt)
4. Propagation: up to 48 hours (typically < 1 hour)

### Option B: Railway

1. Add domain in Railway → Settings → Custom Domain
2. Run `dig railway.app` to get the IP
3. Add A record: `getagenthr.com` → Railway IP
4. Railway auto-provisions SSL

### Manual DNS Steps (for the user)

```
1. Log into your DNS provider (e.g., Cloudflare, Namecheap)
2. Navigate to DNS settings for getagenthr.com
3. Add the following records:

   Type    Name              Value
   ─────── ────────────────  ─────────────────────────
   CNAME   www               cname.vercel-dns.com
   CNAME   @                 cname.vercel-dns.com   (only if provider supports CNAME flattening)
   ─ or ─
   A       @                 76.76.21.21            (Vercel IP if CNAME not supported)

4. Wait for DNS propagation (5 min to 48 hours)
5. Verify: https://getagenthr.com loads the demo
```

> **RED LINE:** Do NOT configure DNS until the deployment is fully tested on the platform's staging URL.

---

## Pre-Deploy Checklist

- [ ] `.env.example` reviewed — no real secrets
- [ ] `.gitignore` covers `.env`, `node_modules`, `dev.db`, `storage/`
- [ ] Build passes: `pnpm verify`
- [ ] All smoke tests pass: `pnpm smoke:*` (lowest priority, skip individual if smoke:cloud passes otherwise)
- [ ] Demo-only banner visible on `/admin`, `/submit`, `/checkout`
- [ ] R3/R4 agents blocked from purchase/API
- [ ] No API keys, secrets, or credentials in repo (grep for `sk-`, `AKIA`, `-----BEGIN`)
- [ ] Language toggle works (zh/en)
- [ ] Upload flow works locally
- [ ] Admin approve/reject works locally
- [ ] Payment is mock mode — no real Alipay keys
- [ ] Auth is mock mode — no real OAuth keys
- [ ] LLM is mock mode — no real API calls

## Post-Deploy Verification

- [ ] `https://<platform-url>` loads without errors
- [ ] Homepage renders, search returns results
- [ ] Agent detail page loads correctly
- [ ] Upload flow completes successfully
- [ ] Admin page loads (with demo banner)
- [ ] `/api/health` returns `200 OK`
- [ ] 404 page renders for unknown routes
- [ ] Language toggle switches between zh/en
- [ ] Checkout shows "MOCK MODE" clearly
- [ ] SSL certificate valid (no browser warning)
- [ ] No console errors (Next.js page errors / API 500s / CORS)
- [ ] DNS resolves (if configured): `dig getagenthr.com`

## Red Lines (DO NOT CROSS)

| Red Line | Risk | Action |
|----------|------|--------|
| Real payment | Financial loss, compliance violation | Keep `PAYMENT_MODE=mock` in all environments |
| Real LLM API | Cost leakage, key exposure | Keep `RUNTIME_MODE=mock` for demo |
| Real auth | Data breach, identity risk | Keep `AUTH_MODE=mock` for demo |
| Secrets in repo | Credential leak, supply chain attack | `.env` in `.gitignore`, never commit |
| No demo banner | User thinks it's production | Banner required on admin/checkout/submit |
| Exposing admin routes | Unauthorized access | Admin routes must have auth check (even mock) |
| Using SQLite in production | Data loss, no concurrency | SQLite for demo only; production needs Postgres |
