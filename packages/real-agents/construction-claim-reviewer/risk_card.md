# Risk Card: Construction Claim Reviewer

## Classification

| Field | Value |
|-------|-------|
| Agent ID | construction-claim-reviewer |
| Risk Level | **R1** (Read-Only, Low Risk) |
| Review Date | 2026-06-23 |
| Reviewed By | AgentHR Risk Board |

## Risk Profile

| Category | Rating | Rationale |
|----------|--------|-----------|
| Data Access | R1 | Reads input claim documentation text. No file system scanning. |
| Modification | R1 | Produces text output. Does not modify any files, code, or system state. |
| Network | R1 | No network calls. Fully offline. |
| Code Execution | R1 | No code execution. Operates entirely on text analysis. |
| Credential Exposure | R1 | Does not read, store, or transmit credentials. |
| Dependencies | R1 | Zero external dependencies. |

## Threat Model

### What could go wrong?

1. **User relies on output as legal/contractual advice.** The reviewer is a completeness tool, not a legal professional. Mitigation: Prominent disclaimer in system prompt and every output.

2. **User inputs confidential construction claim data.** The reviewer processes text locally via Claude Code. Data is not stored or transmitted. Risk is limited to the user's own environment.

3. **Incomplete review due to document format limitations.** Claude Code may not parse complex PDFs, spreadsheets, or drawings. Mitigation: The reviewer flags format-based limitations as MISSING where applicable.

### What cannot go wrong?

- The reviewer cannot write to disk, make network calls, execute code, or modify system state.
- There are no credentials, tokens, or secrets in the package.
- The reviewer does not access any external APIs or databases.
- The reviewer explicitly disclaims legal advice in every output.

## Professional Advice Boundary

This agent performs document completeness checks. It does NOT interpret contract law, adjudicate claims, or replace professional quantity surveyors. All outputs are suggestions. Final claim decisions must be made by qualified professionals.

## Safety Controls

| Control | Implementation |
|---------|---------------|
| Read-only permissions | Agent manifest restricts to `read:files` |
| No code execution | System prompt explicitly prohibits execution |
| No network | No HTTP, API, or socket operations |
| Prominent disclaimer | Mandated in system prompt and output format |
| Human-in-loop | Assessment always requires professional QS/legal review |
| No settlement recommendation | System prompt prohibits recommending settlement amounts |

## Incident Response

If the reviewer produces clearly incorrect or harmful output:
1. Cease use immediately.
2. Do not rely on the output for any decision-making.
3. Consult a qualified quantity surveyor or construction lawyer.
4. File a report at [AgentHR repository issues](https://github.com/example/agenthr/issues).

## Legal Notice

This agent is a document completeness tool. It is not a substitute for
professional quantity surveying, contract administration, or legal advice.
Always engage qualified professionals for construction claim preparation
and review.

## Approval

| Role | Date | Decision |
|------|------|----------|
| AgentHR Risk Board | 2026-06-23 | APPROVED for R1 classification |
