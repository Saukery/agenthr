# Example Review Report (Output)

> **NOTE:** This is a purely fictional example for testing purposes only.

---

```yaml
assessment: INCOMPLETE
summary: Claim documentation is well-structured with cost breakdown and site records, but missing key evidence for EOT substantiation and contract compliance.

claim_type: Extension of Time and Loss & Expense
contract: FIDIC Red Book 1999 (with amendments)
claimed_amount: $187,500.00 (Loss & Expense) + 14 days EOT

document_checklist:
  contract_basis: FOUND - FIDIC Red Book 1999 identified. Contract sum stated. Contract date provided.
  claim_identification: FOUND - Variation V-024 clearly identified. Claim period stated. Type stated as EOT + L&E.
  quantity_evidence: PARTIAL - Photographs referenced but not reviewable in text form. No measured quantities of rock removed. No BOQ rate comparison provided.
  site_records: FOUND - Daily site diary extracts provided. Labour returns provided. Plant invoices provided.
  timeline: PARTIAL - Updated programme referenced but not included. Baseline programme not attached. No critical path analysis demonstrating 14-day delay impact.
  cost_breakdown: FOUND - Detailed breakdown provided with labour, plant, preliminaries, and overhead items.
  certification_history: MISSING - Previous certificate numbers and amounts not stated. Cumulative certified-to-date not provided.

missing_documents:
  - Baseline programme (original approved schedule)
  - Updated programme showing revised concrete pour dates (referenced but not attached)
  - Critical path analysis demonstrating that 14-day delay impacts project completion
  - Geotechnical Baseline Report (for comparison with encountered conditions)
  - Previous interim payment certificate numbers and amounts
  - BOQ rate breakdown for comparison with claimed rates
  - Measured quantities of rock removed (m3) with supporting measurement sheet

evidence_gaps:
  - The 14-day EOT claim lacks a critical path analysis. Without this, it is unclear whether the delay actually impacts the project completion date or could be absorbed by float.
  - Claimed rock breaking quantities are not measured. Loss & Expense breakdown references 14 days of labour and plant but does not state the volume of rock removed or compare it to the BOQ rock breaking rate.
  - The Geotechnical Baseline Report is referenced as not indicating rock, but the report itself is not provided for verification.

risk_points:
  - severity: HIGH
    risk: EOT likely to be challenged without critical path analysis. Engineer may reject or reduce the 14-day extension.
  - severity: HIGH
    risk: Loss & Expense claim may be reduced if measured quantities of rock are not provided. Engineer may apply BOQ rates rather than claimed daywork rates.
  - severity: MEDIUM
    risk: Head office overhead and profit at $39,800 (21% of claim) may exceed typical contract allowance. Verify overhead percentage against contract provisions.
  - severity: MEDIUM
    risk: No certification history means the contractor's current financial position on the project is unclear. Cumulative claims may exceed bond or guarantee limits.
  - severity: LOW
    risk: Photographs referenced but cannot be reviewed in this format. Recommend verifying photo logs against site diary dates.

negotiation_notes:
  - Strong position: Site Instruction SI-089 was issued same day as notification, indicating Engineer acknowledged the unforeseen condition.
  - Weak position: Lack of measured quantities makes the claim vulnerable to rate-based reduction.
  - The contractor should prioritize producing a critical path analysis and measurement sheet for rock quantities.

disclaimer: |
  This review is for document completeness purposes only.
  It does not constitute legal advice or claim adjudication.
  All outputs must be reviewed by a qualified construction professional.
```
