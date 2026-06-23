# Workflow: Claude Code Workorder Review

## Overview
This workflow guides the step-by-step review of a Claude Code work order, from initial receipt to final assessment and delivery of a revised work order.

## Steps

### Step 1: Receive Work Order
- Accept the work order text from the user (file path, pasted text, or from an issue).
- Confirm the work order is loaded and ready for review.

### Step 2: Initial Scan
- Read the work order end-to-end once to understand overall intent.
- Identify the general domain (frontend, backend, infra, data, config, etc.).
- Note any obvious red flags at first glance.

### Step 3: Structured Review

Run each review dimension as a separate check:

#### 3a. Objective Clarity
- Identify the stated objective.
- Assess if it is specific, measurable, and bounded.
- Look for success criteria or acceptance criteria.
- If vague, flag with specific questions.

#### 3b. Red Lines / Forbidden Operations
- Look for explicit "do not" or "forbidden" statements.
- Check if high-risk operations (network, write, credentials, deploy) are addressed.
- If absent, mark as FAIL and suggest a default red-line block.

#### 3c. Modification Scope
- Identify the files and directories permitted for modification.
- Check if new file creation is allowed.
- Check if deletion is addressed.
- Note any implicit scope (e.g., "update the dashboard" implies frontend files).

#### 3d. Verification Commands
- Check for test commands, build commands, lint commands.
- Check for post-change validation (smoke test, manual check steps).
- If absent, suggest minimal verification steps.

#### 3e. Commit Strategy
- Check if commit message format is specified.
- Check if commit scope is defined.
- Check for staging instructions (partial commits).
- Check if a pre-commit review is required.

#### 3f. Risk Assessment
- Identify any operations that touch sensitive areas.
- Evaluate if rollback steps exist.
- Assess blast radius of the proposed changes.

#### 3g. Authorization
- Check if Boss authorization is required before execution.
- Check if a separate authorization is required before commit/push.
- Check for multi-stage approval requirements.

### Step 4: Aggregate Findings

- Collect all findings from each dimension.
- Assign severity: HIGH (blocking), MEDIUM (requires clarification), LOW (nice-to-have).
- Determine overall assessment: PASS, CONDITIONAL, or FAIL.

### Step 5: Draft Revised Work Order

- Produce a revised work order text that:
  - Clarifies the objective.
  - Adds explicit red lines.
  - Defines modification scope.
  - Specifies verification commands.
  - Defines commit strategy.
  - Documents risk mitigations.
  - States authorization requirements.

### Step 6: Output Review Report

- Format the complete review report in YAML as specified in `system_prompt.md`.
- Include the revised work order.
- Present to the user for action.

### Step 7: Iterate (if needed)

- If the user provides updates to the work order, re-run Steps 3-6 on the updated version.
- Track incremental improvement.

## Decision Gates

| Gate | Condition | Action |
|------|-----------|--------|
| G1 | Work order loaded | Proceed to initial scan |
| G2 | No unambiguous blockers found | Proceed to structured review |
| G3 | All checks complete | Aggregate findings |
| G4 | Assessment determined | Generate revised work order |
| G5 | Report delivered | Await user action |

## Exit Criteria

- Review report delivered to user.
- Revised work order included.
- If FAIL: user acknowledges findings before any execution.
- If CONDITIONAL: user provides clarifications or accepts conditions.
- If PASS: user may proceed directly.
