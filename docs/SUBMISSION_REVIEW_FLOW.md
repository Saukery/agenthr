# Submission & Review Flow — AgentHR V0.2

## Overview

AgentHR V0.2 introduces a local mock submission, validation, and review pipeline for Agent Packages. This is the foundation for the V0.3 community submission system.

## Submission Flow

```
Creator ──→ Submit Package ──→ Validate ──→ Review Queue ──→ Approve / Reject / Needs Changes
```

### Step 1: Submit

Creators submit an Agent Package (directory following the V0.2 spec). The package is placed in a whitelisted samples directory (V0.2 mock: `samples/agent-packages/`).

### Step 2: Validate

The local validator (`pnpm package:validate`) runs 12 rule categories:
- Required file presence
- agent.yaml schema completeness
- Risk level validity (R0-R4)
- R3/R4 disabled flag
- Forbidden file detection
- Dangerous script pattern scanning

### Step 3: Review Queue

Submissions enter the review queue at `/admin/submissions`. Admin reviewers see:
- Submission title, creator, risk level
- Validation pass/fail status
- Issue count by severity

### Step 4: Review Decision

Reviewers examine the submission detail at `/admin/submissions/[id]`:
- Package manifest summary
- Validation issues
- Review history timeline

Actions (mock in V0.2):
- **Approve** — package is published to the directory
- **Reject** — package is returned with rejection notes
- **Needs Changes** — package is sent back to creator for revision

## Submission Statuses

| Status | Description |
|--------|-------------|
| DRAFT | Creator is still working on the package |
| VALIDATING | Automated validation in progress |
| NEEDS_REVIEW | Passed validation, waiting for human review |
| APPROVED | Approved by reviewer, ready for publishing |
| REJECTED | Rejected by reviewer with notes |
| NEEDS_CHANGES | Reviewer requested changes |

## Validation Issue Severity

| Severity | Meaning | Blocks Publishing |
|----------|---------|:--:|
| BLOCKER | Critical safety issue | ✅ |
| ERROR | Violates a required rule | ✅ |
| WARNING | Recommendation, not required | — |
| INFO | Informational note | — |

## Risk Level Handling

### R0-R2: Normal Review
Packages at R0-R2 risk levels follow the standard review flow. No special restrictions.

### R3: Restricted Review
- R3 submissions require human admin review
- Must verify external API boundaries are documented
- Must confirm authentication and audit requirements
- Disabled in V0.2 mock (flagged as "BLOCKED — R3 submissions are disabled in V0.2")

### R4: Blocked
- R4 submissions are **blocked and cannot be published** in V0.2
- Requires full compliance review (regulatory filing, professional supervision)
- Examples: medical diagnosis, financial trading, legal conclusions

## Finance / Healthcare / Legal Compliance

Submissions in regulated industries must include `complianceNotes` in their agent.yaml:

```yaml
complianceNotes: |
  DISCLAIMER: This agent provides information organization only.
  It does NOT constitute [investment advice / medical diagnosis / legal opinion].
  All outputs must be reviewed by a qualified professional.
```

## V0.2 Mock Boundaries

| Feature | V0.2 Status |
|---------|-------------|
| Local package validation | ✅ Full |
| Mock submission page (/submit) | ✅ Read-only, whitelisted samples |
| Admin review queue | ✅ Mock display |
| Review actions (approve/reject) | ✅ Mock — buttons are disabled |
| Creator profiles | ✅ Mock data |
| Real file upload | ❌ V0.3 |
| Real user authentication | ❌ V0.3 |
| Server-side validation | ❌ V0.3 |
| Object storage | ❌ V0.3 |
| Community publishing | ❌ V0.3 |

## V0.3 Delivery Plan

- Real file upload (drag & drop or GitHub import)
- Server-side validation pipeline
- Admin approve/reject/needs-changes with email notifications
- Community creator profiles with authentication
- Package version management
- Published agent directory integration
