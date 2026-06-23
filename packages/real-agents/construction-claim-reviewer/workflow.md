# Workflow: Construction Claim Reviewer

## Overview
This workflow guides the step-by-step review of a construction claim submission, from document intake to completeness assessment and risk identification.

## Steps

### Step 1: Receive Claim Documentation
- Accept the claim documentation from the user (file path, pasted text, or uploaded documents).
- Confirm the documents are loaded and ready for review.
- Note whether the submission is a single document or a package of documents.

### Step 2: Initial Classification
- Identify the claim type: Interim Payment, Variation, Extension of Time (EOT), Loss and Expense, or Final Account.
- Identify the governing contract if stated.
- Note the claimed amount if provided.
- If claim type or contract basis is not identifiable, flag as CRITICAL_GAPS immediately.

### Step 3: Structured Document Review

Run each review dimension sequentially:

#### 3a. Contract Basis
- Search for contract name, edition, clause references.
- Look for contract sum, approved variations total, contract dates.
- If contract is not identified, flag as MISSING.

#### 3b. Claim Identification
- Look for claim reference number, period/dates, trigger event.
- Verify the claim type matches the documentation provided.

#### 3c. Quantity / Scope Evidence
- Look for BOQ references, measurement sheets, quantity calculations.
- Check for supporting photos, RFIs, site instructions.
- Compare claimed quantities against typical scope for the work type.

#### 3d. Site Records
- Look for daily diaries, progress reports, delay logs.
- Check if records are contemporaneous (created at time of work) or retrospective.
- For delay claims, check for weather records and labour/plant returns.

#### 3e. Timeline
- Look for baseline programme reference, milestone dates.
- Check for delay analysis methodology (if EOT claim).
- Verify actual versus planned completion dates.

#### 3f. Cost / Amount Breakdown
- Look for detailed breakdown of the claimed amount.
- Check unit rates against contract BOQ rates.
- Identify preliminaries, overhead, profit components.
- Check for supporting invoices or receipts.

#### 3g. Certification History
- Look for previous certificate numbers and amounts.
- Check for reconciliation of previously certified vs. currently claimed amounts.

### Step 4: Cross-Reference Check
- Do the quantities in the claim match the site records?
- Do the dates in the claim match the site diaries?
- Is the cost breakdown consistent with the contract BOQ rates?
- Flag any inconsistencies as risk points.

### Step 5: Compile Missing Documents List
- List all documents or pieces of information that are missing.
- Prioritize: missing contract basis and cost breakdown are HIGH priority.

### Step 6: Identify Risk Points
- Evaluate each missing or partial element for its impact on claim approval.
- Categorize risks: HIGH (likely claim rejection), MEDIUM (likely query from QS/Engineer), LOW (minor clarification needed).
- Note negotiation leverage points from the contractor's perspective.

### Step 7: Output Review Report
- Format the complete review report in YAML as specified in `system_prompt.md`.
- Ensure the disclaimer is included prominently.
- Present to the user.

## Decision Gates

| Gate | Condition | Action |
|------|-----------|--------|
| G1 | Claim documentation loaded | Proceed to initial classification |
| G2 | Claim type identified | Proceed to structured review |
| G3 | All dimensions reviewed | Compile missing documents list |
| G4 | Risk assessment complete | Generate review report |
| G5 | Report delivered | Await user action |

## Exit Criteria
- Review report delivered to user.
- Missing documents list provided.
- Risk points identified with severity.
- Disclaimer prominently displayed.
- User understands this is not legal or contractual advice.
