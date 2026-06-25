# Mock-Only Boundary

> This is a **mock demo** — NOT a production marketplace.
> Do not treat any mock component as production-ready.

---

## Hard Boundaries

| Component | Mock Status | Production Would Need |
|-----------|-------------|----------------------|
| Payment processing | MOCK — no real money moves | Alipay HK / Stripe integration, PCI compliance |
| LLM API calls | MOCK — no external API calls | Real API keys, cost tracking, rate limits |
| User authentication | MOCK — any email + password works | OAuth (Google/GitHub), MFA, session management |
| File upload storage | MOCK — stored on local disk | Cloud storage (S3, R2, OSS), CDN |
| Database | MOCK — SQLite (`prisma/dev.db`) | PostgreSQL, connection pooling, migrations |
| Admin CRUD | MOCK — no real user verification | RBAC, audit logs, approval workflows |
| Email notifications | MOCK — not sent | Real SMTP, transactional email service |
| API rate limiting | MOCK — not enforced | Rate limiting, DDOS protection |

## What "Mock" Means

- **Payment:** Checkout shows "MOCK MODE — no real payment taken." All transactions are simulated.
- **LLM:** Search results, agent descriptions, and recommendations use static/fake data. No model is called.
- **Auth:** Any credentials (e.g., `demo@agenthr.com` / `password`) log you in. No real user database.
- **Uploads:** Files are saved to `storage/` on local disk. Not backed up, not scanned for malware.
- **Admin:** Admin routes (`/admin/*`) are accessible with mock credentials only. No real moderation.

## Required Notice

Before making the demo publicly accessible, ensure the following notice is prominently displayed:

```
This is a DEMO environment. No real payments, no real AI, no real authentication.
All data is for demonstration purposes only.
```

Place this notice on:
- **`/admin`** — top of every admin page
- **`/submit`** — above the submission form
- **`/checkout`** — above the payment form
- **Footer** — on every page (`SiteNotice` or `DemoBanner` component)

## Routes That Must Remain Protected

```
/admin/*         — mock auth required (even mock!)
/api/admin/*     — mock auth required
/api/payment/*   — mock-only, no real processing
/api/llm/*       — mock-only, no real inference
```

> **RED LINE:** Do not expose admin routes to the public internet without at least mock authentication. Even in demo mode, admin panels must require login.

## What Visitors Should Understand

- This is a **concept demonstration**
- Agents shown are **mock/example content** unless tagged as "real"
- Purchases are **simulated** — no money changes hands
- Your uploaded files are **not private** in demo mode
- Demo data may be **reset at any time**
- There is **no SLA, no uptime guarantee, no support**
