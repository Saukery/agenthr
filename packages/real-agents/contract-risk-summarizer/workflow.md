# Workflow: Contract Risk Summarizer

## Overview
This workflow guides the step-by-step extraction and risk assessment of a contract document, from text intake to structured summary output.

## Steps

### Step 1: Receive Contract Text
- Accept the contract text from the user (file path, pasted text, or extracted from PDF via OCR).
- Confirm the contract is loaded and ready for review.
- Note any limitations (e.g., OCR quality, missing pages, illegible sections).

### Step 2: Initial Identification
- Scan for key metadata: parties, date, governing law.
- If governing law is missing, flag as a risk finding immediately.
- Identify the nature of the contract (SaaS, services, construction, employment, NDA, etc.).

### Step 3: Clause-by-Clause Extraction

Process each extraction dimension in order:

#### 3a. Parties and Effective Date
- Extract full legal names of all parties.
- Identify signature date, effective date, and any retroactive effect.
- Check for correctly named legal entities (not just trading names).

#### 3b. Payment Terms
- Locate the pricing clause.
- Extract the contract value or fee structure.
- Identify payment milestones and timing.
- Check for late payment interest rate.
- Note currency and exchange rate provisions.
- Flag any unilateral price adjustment rights.

#### 3c. Delivery / Scope / Acceptance
- Identify the scope of work or deliverables.
- Extract acceptance criteria and review period.
- Note delivery timeline and milestones.
- Flag any liquidated damages or penalty clauses for delay.

#### 3d. Liability and Indemnification
- Locate the limitation of liability clause.
- Extract the liability cap (e.g., "one year's fees," "contract value," specific amount).
- Identify exclusions from the cap.
- Locate indemnification clauses — note scope, triggers, and whether defense is sole or joint.
- Flag any unlimited liability for commercial risks (not just statutory exclusions).

#### 3e. Intellectual Property
- Identify IP ownership provisions.
- Distinguish background vs. foreground IP treatment.
- Check for license grants back to the provider.
- Flag any assignment of pre-existing IP to the client.

#### 3f. Confidentiality and Data
- Locate the confidentiality clause.
- Extract the confidentiality duration.
- Identify permitted disclosure exceptions.
- Check for data protection and breach notification provisions.

#### 3g. Termination
- Extract termination for convenience terms (notice, fees).
- Extract termination for cause terms (cure periods, material breach definition).
- Identify post-termination obligations (return of data, transition assistance).

#### 3h. Dispute Resolution
- Identify the governing law and jurisdiction.
- Check for multi-tiered dispute resolution requirements.
- Note any arbitration clause and rules.
- Flag any mandatory venue that is inconvenient for one party.

#### 3i. Insurance
- Extract required insurance types and minimum limits.
- Note any additional insured or waiver of subrogation requirements.

### Step 4: Cross-Clause Analysis
- Do payment terms reference acceptance? (e.g., "payment within 30 days of acceptance" — but acceptance clause may give unlimited rejection rights)
- Do liability caps apply to indemnification obligations? (Often indemnities are carved out from liability caps, creating uncapped exposure)
- Does termination for convenience allow termination during a fixed term without penalty?
- Are confidentiality obligations one-sided or mutual?

### Step 5: Risk Assessment
- For each finding, assign severity: HIGH, MEDIUM, or LOW.
- Consider the finding from both parties' perspectives.
- Note the practical implication: what would happen in a dispute or non-performance scenario?
- Provide a clear modification suggestion.

### Step 6: Determine Overall Risk Level

| Level | Criteria |
|-------|----------|
| **HIGH** | One or more HIGH severity findings. Fundamental imbalance in liability, payment, or IP. |
| **MEDIUM** | MEDIUM severity findings present. Some imbalance but typical for the contract type. |
| **LOW** | Mostly balanced. Standard market terms. Minor clarifications only. |

### Step 7: Output Structured Summary
- Format the complete summary in YAML as specified in `system_prompt.md`.
- Include modification priorities (HIGH priority = must fix, MEDIUM = should fix, LOW = nice to fix).
- Ensure the disclaimer is included prominently.
- Present to the user.

## Decision Gates

| Gate | Condition | Action |
|------|-----------|--------|
| G1 | Contract text loaded | Proceed to initial identification |
| G2 | Contract metadata identified | Proceed to clause extraction |
| G3 | All 9 dimensions extracted | Proceed to cross-clause analysis |
| G4 | Cross-clause analysis complete | Proceed to risk assessment |
| G5 | Overall risk level determined | Generate structured summary |
| G6 | Summary delivered | Await user action |

## Exit Criteria
- Structured summary delivered to user.
- Risk findings identified with severity and modification suggestions.
- Disclaimer prominently displayed.
- User understands this is not legal advice.
