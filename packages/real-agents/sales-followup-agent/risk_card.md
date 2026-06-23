# Risk Card: Sales Follow-up Agent

## Classification

| Field | Value |
|-------|-------|
| Agent ID | sales-followup-agent |
| Risk Level | **R1** (Read-Only, Low Risk) |
| Review Date | 2026-06-23 |
| Reviewed By | AgentHR Risk Board |

## Risk Profile

| Category | Rating | Rationale |
|----------|--------|-----------|
| Data Access | R1 | Reads input customer context only. No file system scanning. |
| Modification | R1 | Produces text output. Does not modify any files, code, or system state. |
| Network | R1 | No network calls. Does not send emails or messages. |
| Code Execution | R1 | No code execution. Operates entirely on text generation. |
| Credential Exposure | R1 | Does not read, store, or transmit credentials. |
| Dependencies | R1 | Zero external dependencies. |

## Threat Model

### What could go wrong?

1. **Script is perceived as pushy or harassing.** Despite compliance rules, generated scripts may have aggressive tone. Mitigation: System prompt prohibits harassment; risk flags in output highlight potential issues.

2. **User uses deceptive script.** The agent generates honest scripts, but a user could modify them to be deceptive. Mitigation: This is outside the agent's control. Compliance rules in system prompt educate users.

3. **False sense of sales expertise.** Users may rely on scripts without adapting to their specific customer relationship. Mitigation: Output states scripts are suggestions requiring human review.

4. **Customer privacy concern.** Users may input sensitive customer data. Mitigation: The package stores nothing; data security is the user's platform responsibility.

5. **Script ignores local regulations.** Different jurisdictions have different sales communication laws. Mitigation: System prompt includes compliance reminders but does not replace local legal review.

### What cannot go wrong?

- The agent cannot send emails, make calls, or contact any customer.
- There are no credentials, tokens, or secrets in the package.
- The agent does not access CRM, email, or any external system.
- The agent explicitly prohibits deceptive, harassing, or false-promise scripts.

## Professional Advice Boundary

This agent generates sales follow-up suggestions and sample scripts for reference. It does NOT provide sales training, legal compliance certification, or replace human sales judgment. All scripts must be reviewed and adapted by qualified sales professionals. This agent does not guarantee sales outcomes and does not constitute a binding offer or contract.

## Safety Controls

| Control | Implementation |
|---------|---------------|
| Read-only permissions | Agent manifest restricts to `read:files` |
| No code execution | System prompt explicitly prohibits execution |
| No network | No HTTP, API, or socket operations |
| Prohibited content rules | System prompt has explicit prohibited script types |
| Risk flagging | Output includes risk assessment of suggested scripts |
| Human review required | Disclaimer requires review before use |

## Incident Response

If the agent produces harmful or inappropriate scripts:
1. Cease use immediately.
2. Do not use the generated scripts.
3. Report at [AgentHR repository issues](https://github.com/example/agenthr/issues).

## Legal Notice

This agent is a sales script suggestion tool. It is not a substitute for professional sales training, quality assurance, or legal compliance review. All sales communications should comply with applicable laws and regulations.

## Approval

| Role | Date | Decision |
|------|------|----------|
| AgentHR Risk Board | 2026-06-23 | APPROVED for R1 classification |
