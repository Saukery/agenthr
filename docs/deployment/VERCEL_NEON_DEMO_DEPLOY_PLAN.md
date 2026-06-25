# Vercel + Neon Demo Deploy Plan

> Status: **DEMO-ONLY** -- not for production.
> Target: Vercel Hobby (free) + Neon Free Tier (Postgres) + getagenthr.com

---

## 1. Why Vercel + Neon (not Cloudflare)

| Factor | Vercel + Neon | Cloudflare |
|--------|--------------|------------|
| Next.js native | Native `next start`, zero-config deploys | Pages Functions / Workers require adapter |
| Server Actions | Works out of box, no cold-start wrapper | Must use `pages` mode or Workers adapter |
| Prisma + Postgres | `prisma generate` + direct connection | Edge-compatible requires `@prisma/adapter-pg` + `nodejs_compat` |
| Developer experience | CLI (`vercel deploy`), dashboard, env mgmt | wrangler CLI, more manual |

**Decision:** Vercel Hobby + Neon Free for this demo deployment. Cloudflare would be the production path after Edge-compatible optimizations.

---

## 2. Architecture

```
User --> getagenthr.com (Vercel Hobby)
                |
        Next.js 14 (App Router)
                |
            Server Actions / Route Handlers
                |
            Prisma Client
                |
      +--------------------+
      |   Neon (Postgres)  |  <-- demo database
      +--------------------+
```

- **Vercel Hobby**: 1 concurrent build, 100 GB bandwidth, 6000 build minutes/mo, custom domain
- **Neon Free**: 0.5 GB storage, 100h compute/month, 1 project, branching support
- **Domain**: getagenthr.com (custom domain on Vercel)

---

## 3. Step-by-Step

### 3.1 Create Vercel Project

```bash
# Install Vercel CLI if not present
npm install -g vercel

# Login
vercel login

# From project root
cd /Users/a1/projects/agenthr
vercel link
# Select or create project: agenthr
# Framework: Next.js
# Root directory: ./
# Build command: next build
# Output directory: .next
```

### 3.2 Set Up Neon Database

1. Go to https://console.neon.tech/ and create a free account
2. Create a new project: `agenthr-demo`
3. Region: closest to your users (e.g., AWS us-east-1 or ap-east-1)
4. Copy the connection string from the dashboard:
   ```
   postgresql://alex:xxxx@ep-xxxx.us-east-1.aws.neon.tech/neondb?sslmode=require
   ```

### 3.3 Set DATABASE_URL in Vercel

```bash
vercel env add DATABASE_URL
# Paste the Neon connection string with sslmode=require
# Set to all environments (Production, Preview, Development)
```

Or via Vercel Dashboard: Project Settings > Environment Variables > Add `DATABASE_URL`.

### 3.4 Run Migration

```bash
# Local: set DATABASE_URL to the Neon connection string temporarily
export DATABASE_URL="postgresql://alex:xxxx@ep-xxxx.us-east-1.aws.neon.tech/neondb?sslmode=require"

# Push the schema to Neon
npx prisma db push

# Or use migration:
npx prisma migrate deploy
```

### 3.5 Run Seed

```bash
# Seed the Neon database with demo data
pnpm db:seed
```

### 3.6 Configure Domain

1. Vercel Dashboard > Project > Domains > Add `getagenthr.com`
2. Update DNS records at your domain registrar:
   - Type: CNAME
   - Name: getagenthr.com (or www)
   - Value: cname.vercel-dns.com
3. Wait for DNS propagation (up to 48h, usually minutes)
4. Vercel will auto-provision an SSL certificate

### 3.7 Deploy

```bash
# Deploy to production
vercel --prod

# Or via git: push to main branch triggers auto-deploy
```

---

## 4. Post-Deploy Verification Checklist

- [ ] `https://getagenthr.com` loads with HTTPS
- [ ] Home page renders without errors
- [ ] Agency directory page loads (reads from Neon)
- [ ] Agent detail page loads
- [ ] Admin page loads and shows correct DB stats
- [ ] Demo walkthrough page works
- [ ] `/api/health` returns 200
- [ ] `/api/v1/readiness` returns 200
- [ ] Language toggle works (EN/ZH)
- [ ] Demo-only banner displays at top
- [ ] Admin-demo-warning displays on admin page
- [ ] All pages are demo-only (no real payment, no real LLM, no real auth)

---

## 5. Rollback Plan

### If deployment fails:

```bash
# Rollback to previous deployment
vercel rollback

# Or via Dashboard: select previous deployment and promote
```

### If database migration fails:

```bash
# Re-run with reset (destroys data)
npx prisma migrate reset

# Or restore from Neon branch:
# Neon Console > Branches > Restore from parent branch
```

### Full rollback to local demo:

1. Reset `DATABASE_URL` to `file:./dev.db`
2. Run `npx prisma db push`
3. Re-seed locally
4. Run `pnpm dev`

---

## 6. Demo-Only Boundaries (MUST READ)

> This deployment is **DEMO-ONLY**. The following are NOT implemented:

| Feature | Status | Notes |
|---------|--------|-------|
| Real payment | NO | Mock-only, no real money |
| Real LLM calls | NO | Mock runtime, no real model keys |
| Real auth | NO | Mock accounts, no password storage |
| Real user data | DO NOT UPLOAD | All data is seed/demo |
| Real file hosting | NO | Local storage only |
| Admin protection | NO | No Vercel Password Protection yet |

**Before any production deployment, the following are REQUIRED:**

1. Admin route protection (Vercel Password Protection or Cloudflare Access)
2. Real auth provider (NextAuth, Clerk, etc.)
3. Legal pages (Privacy Policy, Terms of Service)
4. Object storage (S3/R2 for uploads)
5. Rate limiting and DDoS protection
6. Audit logging
7. Production database (Neon paid tier or RDS)
8. Monitoring and alerting
9. Security headers and CSP
10. Real payment integration (if applicable)

---

## 7. Environment Variables for Vercel

Set these in Vercel Dashboard > Project > Environment Variables:

| Variable | Value (Production) | Notes |
|----------|-------------------|-------|
| `DATABASE_URL` | `postgresql://...` | Neon connection string |
| `NEXT_PUBLIC_SITE_URL` | `https://getagenthr.com` | Public site URL |
| `AGENTHR_DEMO_MODE` | `true` | Enables demo-only mode |
| `AGENTHR_DEMO_ADMIN_ENABLED` | `false` | Admin routes disabled in demo |
| `RUNTIME_MODE` | `mock` | No real LLM calls |
| `PAYMENT_MODE` | `mock` | No real payments |
| `AUTH_MODE` | `mock` | No real auth |

---

## 8. Vercel Configuration

Create or update `vercel.json` in project root:

```json
{
  "framework": "nextjs",
  "buildCommand": "npx prisma generate && next build",
  "outputDirectory": ".next",
  "installCommand": "pnpm install"
}
```

---

## 9. Cost

| Service | Plan | Monthly Cost |
|---------|------|-------------|
| Vercel | Hobby (free) | $0 |
| Neon | Free Tier | $0 |
| Domain | getagenthr.com (existing) | $0 (already registered) |
| **Total** | | **$0/mo** |
