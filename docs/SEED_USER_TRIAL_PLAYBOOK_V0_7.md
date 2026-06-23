# Seed User Trial Playbook — AgentHR V0.7

> Target: 20 seed users across 5 groups. Goal: validate willingness-to-pay and product-market fit across five product tracks before V1.0.

## Seed User Groups

| Group | N | Profile | Assigned Agent(s) | Channel |
|-------|---|---------|-------------------|---------|
| **Construction** | 6 | Construction PMs, project directors, quantity surveyors | `construction-claim-reviewer` | Industry contacts, WeChat groups |
| **Code / AI Workflow** | 5 | Developers, tech leads, AI workflow engineers | `claude-code-workorder-reviewer` | Developer communities, GitHub, tech WeChat |
| **Contract / Business** | 3 | Legal ops, contract managers, startup founders | `contract-risk-summarizer` | Legal forums, startup networks |
| **Content / E-commerce** | 3 | Content creators, social media managers, e-commerce operators | `xiaohongshu-content-planner` | Creator communities, Xiaohongshu networks, e-commerce WeChat groups |
| **Sales / Service / Ops** | 3 | Sales reps, customer support leads, operations managers | `sales-followup-agent`, `customer-ticket-router` | Sales CRM groups, ops communities, LinkedIn

## Recruitment Criteria

- **Must**: Has real need in the assigned domain (e.g., construction PM who reviews visa claims).
- **Must**: Willing to spend 20-30 minutes on a structured trial.
- **Must**: Comfortable with AI tools (basic familiarity).
- **Nice**: Works at a company with >10 employees (more realistic B2B signal).
- **Avoid**: Competitors, journalists, overly skeptical users who will derail the session.

## Trial Flow (30 min total)

```
Welcome (2 min) → Intro (5 min) → Demo (10 min) → Real Task (15 min) → Feedback (8 min)
```

### 1. Welcome (2 min)
- Thank the user.
- Confirm: this is an internal test, not a commercial product.
- Confirm: no real PII, no confidential data required.
- Confirm: they can stop anytime.

### 2. Intro (5 min)
- What is AgentHR? (30-sec elevator pitch)
- What does this specific agent do?
- What it does NOT do (boundaries).

### 3. Demo (10 min)
- Walk through the agent's quick start flow.
- Show 1 pre-prepared example input + output.
- Highlight the output format and what to look for.

### 4. Real Task (15 min)
- User submits their own real (or anonymized) input.
- Observe: does the user understand how to format input?
- Observe: does the output make sense to the user?
- If stuck: facilitator offers guidance (but does not override the agent's output).

### 5. Feedback (8 min)
- Collect structured feedback (see `SEED_USER_FEEDBACK_FORM.md`).
- Key questions:
  - Would you pay for this?
  - How much?
  - What was the most useful output?
  - What's unnecessary or missing?
  - Would you recommend to a colleague?

## Metrics to Track

| Metric | Target | How to Measure |
|--------|--------|---------------|
| Willing to pay | ≥60% | Direct question in feedback form |
| Price point mode | TBD | Aggregate "willing price" field |
| "Would recommend" ≥4/5 | ≥70% | 5-point Likert in feedback form |
| Task completion rate | ≥80% | User successfully completes a real task |
| Time saved estimate | >30 min | User's self-reported estimate |

## Trial Boundaries (Hard Rules)

1. **No legal advice.** All agents disclaim legal opinions. If a user asks for legal interpretation, redirect: "This is a document review tool — please consult a qualified professional."
2. **No financial promises.** Do not claim the agent will save money or reduce risk in absolute terms.
3. **No real PII unless explicitly authorized.** If a user volunteers PII, confirm explicit authorization before the agent processes it.
4. **No storage of user data.** Trial inputs are processed ephemerally. No data is saved to the AgentHR database.
5. **No auto-renew or billing.** This is a free trial. No payment information is collected.

## Post-Trial Actions

- Send thank-you message within 24 hours.
- Share aggregated feedback summary (no individual attribution).
- Option to join waitlist for V1.0.
- Mark user in tracker: interested / not interested / need follow-up.

## Facilitator Script (Quick Reference)

```
"Hi [name], thanks for testing AgentHR. This is an internal test — there's no
commitment, no payment, and no confidential data needed. I'll show you how
the [agent name] works, then you can try it with your own content.
We'll wrap up with a few quick questions. Sound good?"
```
