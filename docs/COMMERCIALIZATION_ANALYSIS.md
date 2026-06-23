# Commercialization Analysis — AgentHR V0.7A

**Can AgentHR make money?**

This document analyzes three revenue streams, recommends the first 12 real agents to produce, and identifies the key risks.

> **V0.7A update:** Construction is not the only target. AgentHR has expanded to 5 product tracks:
> AI Workflow/Developer, Document/Contract/Business, Content/E-commerce, Sales/Service/Ops,
> and Industry Vertical. The five tracks reflect diverse real-world AI adoption patterns
> and broaden the addressable market beyond any single vertical.

## Three Revenue Streams

### 1. Download Packages (Direct Sales)

Users pay for each agent package they download. This is the primary V0.5A monetization model.

| Aspect | Detail |
|--------|--------|
| Model | One-time payment per agent package |
| Price range | 99-499 CNY per package (suggested) |
| Cost of goods | Agent creation + hosting (near zero) |
| Target buyer | Individual developers, small teams |
| V0.5A status | Implemented (mock payment + download grant) |

**Pros:** Simple model, upfront revenue, easy to understand.
**Cons:** One-time revenue per user, need to keep creating new agents.

### 2. Hosted Agent Calls (Runtime-as-a-Service)

Users pay per API call to run agents on AgentHR infrastructure (developer API from V0.4).

| Aspect | Detail |
|--------|--------|
| Model | Subscription (monthly runs) + overage |
| Price range | Free tier (100 runs) → Pro 99 CNY/mo (5000 runs) → Team 499 CNY/mo (50000 runs) |
| Cost of goods | LLM API costs (Claude API ~$0.015/run) |
| Target buyer | Developers, agencies, enterprises |
| V0.5A status | Mock API implemented (V0.4), rate plans exist |

**Pros:** Recurring revenue, scales with usage, lock-in effect.
**Cons:** LLM API costs eat margins, need reliable infrastructure.

### 3. API Membership (Developer Platform)

Third-party developers build on AgentHR platform, paying for API access.

| Aspect | Detail |
|--------|--------|
| Model | API key subscription + per-query billing |
| Price range | Free tier → Developer (~$20/mo) → Enterprise (custom) |
| Target buyer | AI tool builders, internal tool teams |
| V0.5A status | Mock API keys exist, no real metering |

**Pros:** Platform effect, ecosystem moat.
**Cons:** Network effects take time, require critical mass.

## First 12 Real Agents (Recommended)

These should be produced before opening the marketplace. Prioritize agents that demonstrate value immediately.

### Tier 1: Ship First (4 agents, <2 weeks each)

| # | Agent | Role | Risk | Why First |
|---|-------|------|------|-----------|
| 1 | Construction Contract Checker | Construction | R1 | Clear pain point, large construction market in China, agent already partially designed |
| 2 | Senior Code Reviewer | Coding | R1 | The flagship agent — easy to demonstrate, universally useful |
| 3 | Tech Documentation Writer | Documentation | R1 | Produces visible output, easy to evaluate quality |
| 4 | Financial Report Analyzer | Finance | R1 | High perceived value for business users, clear deliverable |

### Tier 2: Next 4 agents (Weeks 3-4)

| # | Agent | Role | Risk | Rationale |
|---|-------|------|------|-----------|
| 5 | PRD Writer | PM | R0 | Low risk (prompt only), valuable for product teams |
| 6 | Data Science Assistant | Research | R2 | Demonstrates code execution capability |
| 7 | Resume Screener | HR | R1 | High demand in HR departments |
| 8 | Customer Service Bot | Sales | R1 | Widest addressable market |

### Tier 3: Fill gaps (Weeks 5-6)

| # | Agent | Role | Risk | Rationale |
|---|-------|------|------|-----------|
| 9 | Market Research Agent | Research | R1 | Complements financial analyst |
| 10 | Workflow Automator | Automation | R2 | Highest potential enterprise value |
| 11 | Budget Planner | Finance | R1 | Recurring use case (monthly/quarterly) |
| 12 | SEO Content Writer | Marketing | R0 | High volume use case, easy to demonstrate ROI |

### V0.7A Expansion: Five Tracks, Eight Agents

AgentHR V0.7A reorganizes the product lineup into 5 tracks covering 8 real agent packages:

| Track | Agents | Market |
|-------|--------|--------|
| AI Workflow / Developer | claude-code-workorder-reviewer | Developers, AI engineers, tech leads |
| Document / Contract / Business | contract-risk-summarizer, meeting-notes-action-agent, quote-comparison-agent | Legal ops, contract managers, startup founders |
| Content / E-commerce | xiaohongshu-content-planner | Content creators, social media managers, e-commerce operators |
| Sales / Service / Ops | sales-followup-agent, customer-ticket-router | Sales reps, customer support teams, operations managers |
| Industry Vertical | construction-claim-reviewer | Construction PMs, quantity surveyors, project directors |

This multi-track approach diversifies revenue risk. If one vertical slows (e.g., construction), others can compensate. It also creates cross-sell opportunities: a construction firm that buys the claim reviewer may also want the contract risk summarizer.

### Why These First

1. **R0-R2 only** — Avoid R3/R4 compliance complexity during MVP
2. **Tangible output** — Each agent produces something visible (review comments, docs, reports)
3. **Clear buyer** — Each solves a specific problem for a specific persona
4. **Reusable knowledge** — Building one agent teaches patterns for similar ones

## Pricing Suggestions

| Agent Quality | Price (CNY) | Psychology |
|--------------|-------------|------------|
| Simple / prompt-only (R0) | Free or 49 | Build user base |
| Standard (R1) | 99-199 | Impulse buy for professionals |
| Premium (R2 with code) | 299-499 | Serious tool, serious price |
| Enterprise bundle | 999-4999 | Customization + support |

### Suggested Initial Pricing

| Agent | Suggested Price | Reasoning |
|-------|----------------|-----------|
| Senior Code Reviewer | 99 CNY | Standard R1 agent, clear value |
| Construction Contract Checker | 199 CNY | Niche, higher willingness to pay |
| Financial Report Analyzer | 199 CNY | Business tool, expensable |
| PRD Writer | Free | User acquisition magnet |
| Fullstack Builder | 299 CNY | Highest value output |
| DevOps Automator | 299 CNY | Saves hours of work |

## Creator Revenue Share

For third-party creators (when marketplace opens in V0.7+):

| Model | Split | Notes |
|-------|-------|-------|
| Platform referral | 70/30 (creator/platform) | Standard marketplace rate |
| Hosted runtime | 50/50 after infra cost | Platform covers LLM costs |
| Enterprise deal | Custom | Per-negotiation |

**V0.5A-V0.6:** Platform creates all agents (quality control, learning the market).

## Risks

### Supply Quality
- **Risk:** Agents don't work reliably in real use
- **Mitigation:** Validate every agent package with the existing validation pipeline. Test each agent against 5+ real-world scenarios before listing.
- **Fallback:** Keep agents labeled "MVP" until proven. Offer refunds on first download.

### Hosting Cost
- **Risk:** LLM API costs exceed subscription revenue
- **Mitigation:** Start with one-time download packages (no recurring cost). Move to hosted runtime only when price per call is well under the subscription price.
- **Numbers:** Claude API: ~$0.015 per average run. At 99 CNY/mo Pro plan ($13.70), user gets 5000 runs → $0.0027/run cost. At scale, negotiate volume discounts.

### Payment Compliance
- **Risk:** Real payment integration brings regulatory requirements
- **Mitigation:** Stay mock-only until V0.6. Use Alipay sandbox for testing before going live. Consult a payments lawyer before accepting real money.
- **China-specific:** Need ICP license for mainland server. Need proper payment business license if handling transactions.

### User Acquisition
- **Risk:** No one uses the marketplace
- **Mitigation:** 
  - Find 3-5 seed users (personal network) before launch
  - Offer free first agent download for signups
  - Create comparison pages ("Our Code Reviewer vs ChatGPT vs human")
  - Target developer communities (GitHub, V2EX, Zhihu)

## Next Steps

### Immediate (V0.5A → V0.7A)
1. Produce 3 real agent packages (Construction Contract Checker, Code Reviewer, Financial Analyst)
2. Find 5 seed users through personal network
3. Set up sandbox Alipay testing
4. Get ICP license (if mainland China target)

### Short-term (V0.6 → V0.7A)
5. Launch demo server with 12 agents
6. Integrate real Alipay sandbox (not mock)
7. Collect feedback from seed users
8. Refine pricing based on willingness-to-pay signals

### Medium-term (V0.7A+)
9. Accept first real payments
10. Open marketplace to 3rd-party creators
11. Launch hosted runtime (if demand warrants)
12. Evaluate enterprise licensing

## Summary

AgentHR can make money as a niche agent marketplace. The key is:
1. **Start with download packages** — One-time revenue, zero infrastructure cost, simple payment
2. **Produce agents yourself** — Quality control + learn the market
3. **Validate with seed users** — Before investing in hosted runtime or marketplace
4. **Stay R0-R2** — Avoid regulatory complexity during MVP

The business case is viable but modest. Target: 100 sales at 199 CNY average = 19,900 CNY (~$2,750) in the first 3 months. This covers hosting costs and validates the model. If seed users show strong retention, invest in hosted runtime for recurring revenue.
