# Example Summary Report (Output)

> **NOTE:** This is a purely fictional example for testing purposes only.

---

```yaml
assessment:
  overall_risk: MEDIUM
  summary: Generally well-structured agreement with standard terms. Key risks are Client's
    unilateral acceptance right, Provider's uncapped indemnification, and 60-day payment terms.

contract_metadata:
  parties:
    - TechCorp Solutions Inc. ("Provider")
    - GlobalRetail Group Ltd. ("Client")
  effective_date: 2026-01-15
  governing_law: State of Delaware, USA

extracted_terms:
  payment: |
    Fixed fee $450,000. Three milestones: $150k signing, $150k alpha, $150k final acceptance.
    Net 60 days from invoice - notably longer than standard 30-day terms.
  delivery: |
    Custom inventory management system per Schedule A. 30-business-day acceptance period.
    Provider gets 30 days to remedy defects after rejection.
    Client may reject "for any reason in its sole discretion" - broad rejection right.
  liability: |
    Cap: total fees paid. Exclusions: indemnification, IP infringement, confidentiality breach,
    gross negligence/willful misconduct. Standard exclusions but indemnification carveout
    is notable - uncapped indemnity exposure.
  ip: |
    Client owns all Deliverables (full assignment). Provider retains pre-existing tools/libraries.
    No explicit license from Provider to Client for pre-existing tools embedded in Deliverables.
    No explicit license from Client to Provider for use in future projects.
  confidentiality: |
    Mutual. 3-year post-termination duration. Standard exceptions (law, court order, etc.).
    No data breach notification clause found.
  termination: |
    Either party: 90 days notice for convenience. Client pays for work completed through termination.
    Either party: 30 days cure for material breach.
  dispute_resolution: |
    Binding arbitration, Wilmington Delaware, AAA Commercial Rules.
    No multi-tiered process (negotiation -> mediation -> arbitration).
    Client may be disadvantaged if located outside Delaware.
  insurance: |
    Not found. No insurance requirements specified in the provided text.

risk_findings:
  - severity: HIGH
    clause: Section 3 - Acceptance
    issue: "Client may reject for any reason in its sole discretion"
    implication: Provider could complete development to specification, but Client can reject
      arbitrarily. After two rejection/remedy cycles (60+ days), Provider has no recourse
      except arbitration.
    suggestion: Change to "Client shall not unreasonably withhold or delay acceptance.
      Acceptance is deemed if no rejection notice is provided within the review period."
  - severity: HIGH
    clause: Section 5 - Indemnification (Client's obligation)
    issue: "Client shall indemnify Provider against ALL claims arising from Client's
      use of Deliverables in combination with non-Provider software"
    implication: If Client combines the Deliverables with any third-party software and a
      claim arises, Client bears unlimited, uncapped liability (carved out from liability cap).
      "ALL claims" is extremely broad - could include IP infringement by the third-party software
      or personal injury from Client's hardware.
    suggestion: Narrow to claims alleging that the combination itself causes infringement.
      Cap the Client indemnity at the contract value or a reasonable amount. Add a defense
      and settlement control clause.
  - severity: MEDIUM
    clause: Section 2 - Payment (Net 60)
    issue: Net 60 days from invoice is disadvantageous for Provider
    implication: Provider funds 2 months of operational costs between invoicing and payment.
      For a $450k contract milestone invoiced at alpha delivery, Provider waits 60 days for
      $150k payment. Cash flow risk.
    suggestion: Reduce to Net 30 days, or add late payment interest at 1.5% monthly.
  - severity: MEDIUM
    clause: Section 4 - Liability Cap
    issue: Cap is "total fees paid" not "contract value"
    implication: If Provider breaches early (before full payment), liability cap is the amount
      paid to date (potentially $0 or $150k), not the full contract value of $450k. This creates
      a perverse incentive - the less Provider is paid, the lower their liability exposure.
    suggestion: Cap at "total contract value" or a fixed amount ($450k or higher).
  - severity: MEDIUM
    clause: Section 6 - IP Ownership
    issue: No license for Provider's pre-existing tools embedded in Deliverables
    implication: Provider assigns all Deliverables to Client but retains ownership of pre-existing
      tools. If those tools are embedded in the Deliverables, Client receives them with no
      explicit license. Similarly, Provider has no license to reuse any Client-specific
      configurations or data for future projects.
    suggestion: Add "Provider grants Client a perpetual, irrevocable license to use any
      Provider pre-existing tools embedded in the Deliverables." Add "Client grants Provider
      a non-exclusive license to use any non-proprietary configurations for future projects."
  - severity: LOW
    clause: Section 9 - Dispute Resolution
    issue: No multi-tiered process; mandatory Delaware venue
    implication: If Client is not in Delaware, arbitration costs and travel create a barrier.
      No requirement to negotiate or mediate before arbitration escalates costs.
    suggestion: Add 30-day negotiation period followed by mediation before arbitration.
      Consider remote arbitration or AAA's online procedures.

modification_priorities:
  - priority: HIGH
    change: Section 3 - Change "sole discretion" rejection to "reasonable" rejection with
      deemed acceptance after review period.
  - priority: HIGH
    change: Section 5 - Narrow Client indemnification scope and add cap. Add defense control
      and settlement consent.
  - priority: MEDIUM
    change: Section 2 - Reduce payment terms to Net 30 or add late payment interest.
  - priority: MEDIUM
    change: Section 4 - Change liability cap from "fees paid" to "contract value."
  - priority: MEDIUM
    change: Section 6 - Add license grants for embedded tools and for Provider reuse.
  - priority: LOW
    change: Section 9 - Add multi-tiered dispute resolution (negotiation -> mediation -> arbitration).

disclaimer: |
  This summary is for informational purposes only.
  It does not constitute legal advice or contract review.
  All outputs must be reviewed by a qualified legal professional.
```
