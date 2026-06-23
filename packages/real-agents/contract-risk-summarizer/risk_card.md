# Risk Card: Contract Risk Summarizer

## Classification

| Field | Value |
|-------|-------|
| Agent ID | contract-risk-summarizer |
| Risk Level | **R1** (Read-Only, Low Risk) |
| Review Date | 2026-06-23 |
| Reviewed By | AgentHR Risk Board |

## Risk Profile

| Category | Rating | Rationale |
|----------|--------|-----------|
| Data Access | R1 | Reads input contract text only. No file system scanning. |
| Modification | R1 | Produces text output. Does not modify any files, code, or system state. |
| Network | R1 | No network calls. Fully offline. |
| Code Execution | R1 | No code execution. Operates entirely on text analysis. |
| Credential Exposure | R1 | Does not read, store, or transmit credentials. |
| Dependencies | R1 | Zero external dependencies. |

## Threat Model

### What could go wrong?

1. **User relies on output as legal advice.** The summarizer is a text extraction and risk flagging tool, not a lawyer. Mitigation: Prominent disclaimer in system prompt and every output. Explicit prohibition on legal opinions.

2. **False sense of security.** A LOW risk rating from the summarizer could lead a user to skip professional legal review. Mitigation: The disclaimer explicitly states professional review is required regardless of the risk level.

3. **User inputs confidential contract data.** The summarizer processes text locally (if Claude Code) or via the user's chosen platform. Data security is the user's responsibility. The package itself stores nothing.

4. **Incomplete extraction.** Long or poorly structured contracts may have clauses missed. Mitigation: The output includes "Not found" for missing dimensions, making gaps visible.

### What cannot go wrong?

- The summarizer cannot write to disk, make network calls, execute code, or modify system state.
- There are no credentials, tokens, or secrets in the package.
- The summarizer does not access any external APIs or databases.
- The summarizer explicitly disclaims legal advice in every output.
- The summarizer does not recommend signing or not signing a contract.

## Professional Advice Boundary

This agent organizes and summarizes contract information. It does NOT provide legal opinions, interpret statutes, or replace licensed attorney review. All risk assessments are suggestions for human legal review.

## Safety Controls

| Control | Implementation |
|---------|---------------|
| Read-only permissions | Agent manifest restricts to `read:files` |
| No code execution | System prompt explicitly prohibits execution |
| No network | No HTTP, API, or socket operations |
| Prominent disclaimer | Mandated in system prompt and output format |
| No legal opinions | System prompt prohibits providing legal opinions |
| No sign/reject recommendation | System prompt prohibits recommending whether to sign |
| Missing term disclosure | "Not found" stated explicitly rather than assumed |

## Incident Response

If the summarizer produces clearly incorrect or harmful output:
1. Cease use immediately.
2. Do not rely on the output for any decision-making.
3. Consult a qualified legal professional.
4. File a report at [AgentHR repository issues](https://github.com/example/agenthr/issues).

## Legal Notice

This agent is a text analysis and information organization tool. It is not a
substitute for professional legal advice, contract review, or legal opinions.
Always engage qualified legal professionals for contract review and negotiation.

## Approval

| Role | Date | Decision |
|------|------|----------|
| AgentHR Risk Board | 2026-06-23 | APPROVED for R1 classification |
