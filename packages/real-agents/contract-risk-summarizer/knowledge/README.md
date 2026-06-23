# Knowledge Base: Contract Risk Summarizer

## Reference: Common Contract Risk Patterns

### Pattern 1: Unilateral Change Right
One party can unilaterally change scope, pricing, or terms without the other's consent.
- **Risk:** HIGH. Creates financial and operational uncertainty.
- **Example:** "Provider may update fees upon 30 days notice."
- **Suggestion:** Require mutual written consent for any change.

### Pattern 2: Liability Cap Based on Fees Paid (Not Contract Value)
The liability cap is set at "fees paid to date" rather than the total contract value.
- **Risk:** MEDIUM-HIGH. If the provider breaches early, the cap is disproportionately low.
- **Example:** "Aggregate liability shall not exceed the fees paid by Client in the 12 months preceding the claim."
- **Suggestion:** Cap should be a fixed multiple of contract value or a specific amount.

### Pattern 3: Indemnification Carved Out of Liability Cap
Indemnification obligations are excluded from the general liability cap.
- **Risk:** MEDIUM. Standard practice for IP indemnity, but uncapped indemnities create unlimited exposure.
- **Example:** "The limitation of liability shall not apply to indemnification obligations under Section 5."
- **Suggestion:** Consider a separate cap for indemnification obligations (e.g., 2x contract value).

### Pattern 4: "Best Efforts" Without Definition
Obligations qualified by "best efforts," "commercially reasonable efforts," or similar.
- **Risk:** LOW-MEDIUM. Creates ambiguity about the level of effort required.
- **Example:** "Provider shall use best efforts to meet the delivery timeline."
- **Suggestion:** Define "commercially reasonable efforts" or replace with specific deadlines.

### Pattern 5: Broad "For Any Reason" Rejection
One party can reject deliverables "for any reason" or "in its sole discretion."
- **Risk:** HIGH. Creates uncertainty and potential for bad-faith rejection.
- **Example:** "Client may reject the Deliverables for any reason in its sole discretion."
- **Suggestion:** Replace with "shall not unreasonably withhold acceptance" or objective criteria.

### Pattern 6: No Cure Period for Breach
Either party can terminate immediately for "any breach" without an opportunity to cure.
- **Risk:** MEDIUM. Minor breaches can trigger termination.
- **Example:** "Either party may terminate this agreement upon breach by the other party."
- **Suggestion:** Require material breach with 30-day cure period.

### Pattern 7: Assignment of Pre-Existing IP
Clause that assigns all IP, including the provider's pre-existing tools, to the client.
- **Risk:** HIGH. Provider loses ownership of its own IP.
- **Example:** "All work product, including any pre-existing IP incorporated therein, shall be the sole property of Client."
- **Suggestion:** Pre-existing IP should remain with the provider, with a license grant to the client.

### Pattern 8: No Data Breach Notification
Contract is silent on data breach notification obligations and timing.
- **Risk:** MEDIUM-HIGH. Creates legal and compliance risk, especially under GDPR, CCPA, or similar.
- **Suggestion:** Add clause requiring notification within 48-72 hours of confirmed breach.

### Pattern 9: Unlimited Liability for Commercial Risks
Liability cap has broad exclusions that cover standard commercial risks (not just statutory exclusions).
- **Risk:** HIGH. Essentially creates uncapped liability for most claim types.
- **Example:** Cap exclusions include "any losses arising from the performance of services."
- **Suggestion:** Limit exclusions to: fraud, death/personal injury, IP infringement, confidentiality breach, and statutory liabilities.

### Pattern 10: No Insurance Requirements
Contract is silent on what insurance each party must maintain.
- **Risk:** LOW-MEDIUM. In the event of a claim, the liable party may not have insurance coverage.
- **Suggestion:** Require appropriate insurance types (professional liability, general liability, cyber) with minimum coverage limits.

## Standard Clause Benchmarks

| Clause Type | Market Standard | Aggressive (Pro-Client) | Aggressive (Pro-Provider) |
|-------------|----------------|------------------------|--------------------------|
| Liability Cap | 12 months fees or 1x contract value | Unlimited or 3x contract value | Fees paid to date or zero |
| Indemnity Cap | Same as liability cap | Uncapped | Zero |
| Warranty Period | 12-24 months | 36+ months or indefinite | 90 days or "as-is" |
| Payment Terms | Net 30 | Net 60-90 | Net 15 or advance |
| Termination (convenience) | 30-60 days notice | Immediate or 90 days notice | 90+ days notice |
| Confidentiality | 2-3 years post-termination | Perpetual | 1 year or none |
| Acceptance Period | 15-30 business days | 60+ business days | 5-10 business days |
| Cure Period | 30 days | 15 days or none | 60+ days |
| Dispute Venue | Neutral jurisdiction | One party's home jurisdiction | One party's home jurisdiction |
| SLA Credits | 5-10% monthly credit | 25%+ or termination rights | No SLA or no credits |

## Contract Type Reference

| Type | Key Risk Areas | Standard Terms |
|------|---------------|---------------|
| SaaS | SLA, data ownership, auto-renewal, termination without data export | 99.5%+ uptime, customer owns data, 30-day data export window |
| Services/Consulting | IP ownership, acceptance, scope creep, termination | Client owns deliverables, time & materials cap, change order process |
| NDA/CNDA | Definition of confidential info, duration, exclusions | 2-3 year term, standard exceptions, mutual |
| Development | IP assignment, warranty, acceptance, liability | Full assignment + license back, 12-month warranty, staged acceptance |
| Distribution/Reseller | Territory, exclusivity, minimum commitments, termination | Defined territory, revenue targets, 60-90 day termination notice |
| Employment | IP assignment, non-compete, confidentiality, termination | Assign all work IP, 1-year non-compete (jurisdiction-dependent) |
| Manufacturing | Quality specs, inspection rights, force majeure, liability | Defined specs, right to inspect/reject, mutual force majeure |

## Disclaimer (Repeat)

> **This knowledge base is for reference only. It does not constitute legal advice, contract interpretation, or legal opinions. Always consult qualified legal professionals for contract review and negotiation.**
