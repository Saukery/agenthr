# Example Output — Quote Comparison

> **NOTE:** This is a purely fictional example for testing purposes only.

---

```yaml
comparison_summary:
  title: Infrastructure Monitoring Platform — Supplier Comparison
  date: 2026-06-15
  quotes_compared: 3

quote_overview:
  - quote_id: CST
    supplier: CloudServ Technologies
    date_received: 2026-06-10
    valid_until: 2026-07-10
    total_price: 45000
    currency: USD
  - quote_id: IW
    supplier: InfraWatch Systems
    date_received: 2026-06-08
    valid_until: 2026-07-08
    total_price: 52000
    currency: USD
  - quote_id: MF
    supplier: MonitorFirst Corp.
    date_received: 2026-06-12
    valid_until: 2026-06-30
    total_price: 3600/month
    currency: USD

comparison_table:
  price:
    - dimension: Total Price (Year 1)
      CST: "$45,000 (license + support)"
      IW: "$52,000 (license + support + installation)"
      MF: "$43,200 (subscription, or $38,880 annual)"
    - dimension: Price Structure
      CST: "One-time license + annual support"
      IW: "One-time license + annual support + installation"
      MF: "Monthly subscription (OPEX)"
    - dimension: Hidden Costs
      CST: "Additional nodes $500/node/year"
      IW: "Not stated"
      MF: "N/A (subscription model)"
    - dimension: Price Validity
      CST: "30 days (until 2026-07-10)"
      IW: "30 days (until 2026-07-08)"
      MF: "18 days (until 2026-06-30) — SHORT VALIDITY"
  delivery:
    - dimension: Timeline
      CST: "48-hour access + 2-3 weeks deployment"
      IW: "24-hour delivery + 10 business days installation"
      MF: "Instant self-service signup"
    - dimension: Shipping/Activation
      CST: "Remote installation assistance included"
      IW: "On-site installation included ($10k line item)"
      MF: "Self-service (no installation fee)"
    - dimension: Acceptance Process
      CST: "Not stated"
      IW: "5 business days acceptance testing after installation"
      MF: "Not stated (SaaS — no acceptance process)"
  payment:
    - dimension: Schedule
      CST: "100% upon signing"
      IW: "50% on order, 50% upon acceptance"
      MF: "Monthly invoicing; annual commitment available"
    - dimension: Deposit Required
      CST: "Full payment upfront"
      IW: "50% upfront"
      MF: "No deposit"
    - dimension: Payment Terms
      CST: "Net 15"
      IW: "Net 30"
      MF: "Net 30"
  warranty:
    - dimension: Warranty Period
      CST: "12 months"
      IW: "24 months"
      MF: "N/A (SaaS — SLA-based)"
    - dimension: Support SLA
      CST: "Business hours, 4-hour response"
      IW: "24/7, 2-hour response (critical)"
      MF: "24/7 chat and email, 1-hour response"
    - dimension: Post-Warranty Cost
      CST: "$8,000/year"
      IW: "$6,000/year"
      MF: "Included in subscription"

key_differences:
  - dimension: Price Model
    detail: "CST and IW are CAPEX (one-time license + annual support). MF is OPEX (monthly subscription). Year 1 costs are comparable ($43-52k), but total cost over 3 years differs significantly."
    impact: "CAPEX: CST ~$61k, IW ~$64k over 3 years (license + 3x support). OPEX: MF ~$130k over 3 years at monthly rate, ~$117k with annual commitment. OPEX is more expensive long-term but requires no upfront payment."

  - dimension: Upfront Payment
    detail: "CST requires 100% upfront ($45k). IW requires 50% upfront ($26k). MF requires $0 upfront."
    impact: "CST has highest cash flow impact. MF is best for cash preservation."

  - dimension: Warranty Duration
    detail: "CST offers 12 months warranty. IW offers 24 months — double the coverage."
    impact: "IW provides longer warranty protection for the same class of product."

  - dimension: Support Quality
    detail: "CST: Business hours only, 4-hour response. IW and MF: 24/7 support with faster response times."
    impact: "CST's support is significantly less responsive. May be insufficient for critical infrastructure monitoring."

  - dimension: Implementation Approach
    detail: "CST: Remote-only setup. IW: Includes on-site installation. MF: Self-service."
    impact: "IW's on-site installation ($10k) may provide faster, smoother deployment but adds cost. MF's self-service is fastest but requires internal expertise."

  - dimension: Pricing Flexibility
    detail: "MF offers monthly or annual billing. CST offers node-based scaling. IW's pricing for additional nodes is not stated."
    impact: "MF most flexible for changing needs. CST has clear scaling cost."

risk_flags:
  - quote_id: CST
    risk: "100% upfront payment with 2-3 week deployment timeline — buyer assumes full payment risk before delivery"
    severity: HIGH
  - quote_id: CST
    risk: "Business hours support only — no coverage for evenings/weekends"
    severity: MEDIUM
  - quote_id: CST
    risk: "No acceptance process stated — unclear how to verify delivery meets requirements"
    severity: MEDIUM
  - quote_id: IW
    risk: "Price breakdown shows on-site installation as separate $10k line item — verify if this is negotiable or if remote setup is available at lower cost"
    severity: LOW
  - quote_id: IW
    risk: "Pricing for additional nodes not stated — potential hidden scaling cost"
    severity: MEDIUM
  - quote_id: MF
    risk: "Quote valid only until 2026-06-30 (18 days from comparison date) — pricing may change"
    severity: HIGH
  - quote_id: MF
    risk: "Subscription model over 3 years costs significantly more than license model"
    severity: MEDIUM
  - quote_id: ALL
    risk: "No supplier references, case studies, or security/compliance certifications provided in quotes"
    severity: INFO

missing_information:
  - quote_id: CST
    missing:
      - "Acceptance criteria or process"
      - "Late delivery penalties"
      - "Data migration support"
      - "Security/compliance certifications"
      - "Termination conditions (if license)"
  - quote_id: IW
    missing:
      - "Pricing for additional nodes"
      - "Training scheduling flexibility"
      - "Data export/portability terms"
      - "Software update / upgrade policy"
  - quote_id: MF
    missing:
      - "Data retention policy"
      - "Service credits details (beyond SLA breach)"
      - "Contract term commitment details (month-to-month vs annual)"
      - "Data migration support (if switching providers)"

disclaimer: |
  This comparison is for informational purposes only.
  It does not constitute procurement advice, legal conclusions,
  or supplier evaluation. All decisions should be made by
  qualified procurement professionals.
```
