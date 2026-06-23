# Risk Card: Claude Code Workorder Reviewer

## Classification

| Field | Value |
|-------|-------|
| Agent ID | claude-code-workorder-reviewer |
| Risk Level | **R1** (Read-Only, Low Risk) |
| Review Date | 2026-06-23 |
| Reviewed By | AgentHR Risk Board |

## Risk Profile

| Category | Rating | Rationale |
|----------|--------|-----------|
| Data Access | R1 | Reads input work order text only. No file system scanning. |
| Modification | R1 | Produces text output. Does not modify any files, code, or system state. |
| Network | R1 | No network calls. Fully offline. |
| Code Execution | R1 | No code execution. Operates entirely on text analysis. |
| Credential Exposure | R1 | Does not read, store, or transmit credentials. |
| Dependencies | R1 | Zero external dependencies. |

## Threat Model

### What could go wrong?

1. **False negative** (review says PASS when work order is risky): The reviewer may miss subtle risks. Mitigation: The output is advisory; a human always makes the final call.

2. **Over-caution** (review blocks safe work orders): The reviewer may flag benign operations. Mitigation: Output includes a revised work order that addresses concerns, not just a block.

3. **Prompt injection via work order text**: A malicious work order could attempt to override the reviewer's instructions. Mitigation: The system prompt explicitly anchors the agent's identity and does not allow role-switching based on input content.

### What cannot go wrong?

- The reviewer cannot write to disk, make network calls, execute code, or modify system state.
- There are no credentials, tokens, or secrets in the package.
- The reviewer does not access any external APIs or databases.

## Safety Controls

| Control | Implementation |
|---------|---------------|
| Read-only permissions | Agent manifest restricts to `read:files` |
| No code execution | System prompt explicitly prohibits execution |
| No network | No HTTP, API, or socket operations |
| Output disclosure warning | Every output includes context that this is an AI-generated review |
| Human-in-loop | PASS/CONDITIONAL/FAIL assessment always requires human decision |

## Incident Response

If the reviewer produces clearly incorrect or harmful output:
1. Cease use immediately.
2. Review the input work order for prompt injection.
3. File a report at [AgentHR repository issues](https://github.com/example/agenthr/issues).
4. Do not rely on reviewer output for safety-critical decisions.

## Professional Advice Boundary

This agent reviews work order structure and completeness. It does NOT make engineering decisions, approve production deployments, or replace human code review. All outputs are suggestions for the human operator. This is not professional engineering advice.

## Professional Advice Boundary

This agent reviews work order structure and completeness. It does NOT make engineering decisions, approve production deployments, or replace human code review. All outputs are suggestions for the human operator to evaluate.

## Approval

| Role | Date | Decision |
|------|------|----------|
| AgentHR Risk Board | 2026-06-23 | APPROVED for R1 classification |
