# Pre-Deploy Checklist: getagenthr.com

> Run through every item before deploying the demo to any cloud platform.
> Mark [x] when complete, [ ] if blocked/skipped with a reason.

---

## Configuration & Security

- [ ] `.env.example` reviewed — no real secrets, no real keys, only placeholder values
- [ ] `.gitignore` covers `.env`, `.env.local`, `node_modules/`, `.next/`, `prisma/dev.db`, `prisma/dev.db-journal`, `storage/`
- [ ] `grep -rE 'sk-|AKIA|-----BEGIN.*PRIVATE KEY' src/ --include='*.ts' --include='*.tsx'` — no hits
- [ ] `grep -rE 'ALIPAY_APP_PRIVATE_KEY' .env 2>/dev/null` — no real key (if `.env` exists)

## Build & Test

- [ ] `pnpm build` passes with no errors
- [ ] `pnpm lint` passes with no errors
- [ ] `pnpm typecheck` passes with no errors
- [ ] All existing smoke tests pass: `pnpm smoke:cloud` (or individual `pnpm smoke:*`)
- [ ] `pnpm dev` starts without warnings

## Demo-Only Banners

- [ ] `/admin` — demo-only banner visible at page top
- [ ] `/submit` — demo-only notice visible above form
- [ ] `/checkout` — "MOCK MODE — no real payment taken" visible
- [ ] Footer — demo notice visible on every page
- [ ] Text reads: "This is a DEMO environment. No real payments, no real AI, no real authentication."

## Feature Verification (Local)

- [ ] Homepage loads, search works
- [ ] Agent detail page renders scores and reviews
- [ ] Language toggle switches between zh/en
- [ ] Upload flow: file selected → validation passes → submission created
- [ ] Admin page: pending submissions visible
- [ ] Admin approve/reject: approve → agent becomes visible; reject → agent hidden
- [ ] Checkout flow: pricing visible → "MOCK MODE" shown → simulated success
- [ ] R3/R4 agents blocked from purchase/API routes
- [ ] Developers page loads with API docs (even if static)

## Cloud Platform

- [ ] Vercel/Railway project created but **NOT deployed yet**
- [ ] Environment variables configured in platform dashboard (from `.env.example`)
- [ ] Build command: `pnpm build`
- [ ] Output directory: `.next` (Vercel) or `Dockerfile` (Railway/Render)
- [ ] Node version set to 18+ (20 recommended)

## DNS (Documented Only — Do Not Execute)

- [ ] DNS steps documented in `CLOUD_DEMO_READINESS.md`
- [ ] Domain `getagenthr.com` registered (or registrar confirmed)
- [ ] **DNS NOT configured yet** — wait for successful staging deployment first

## Demo Walkthrough

- [ ] Demo walkthrough script written (see `docs/demo/SEED_USER_DEMO_SCRIPT.md`)
- [ ] 5 feedback questions prepared
- [ ] Seed user credentials documented (e.g., `demo@agenthr.com`)

## Final Checks

- [ ] No `.env` file staged: `git status | grep .env` → no output
- [ ] No `dev.db` staged: `git status | grep dev.db` → no output
- [ ] `git status` clean (or intentionally unstaged files only)
- [ ] Smoke script `scripts/smoke-cloud-demo-readiness.ts` passes
