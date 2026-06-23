# Risk Card: Customer Ticket Router

## Classification

| Field | Value |
|-------|-------|
| Agent ID | customer-ticket-router |
| Risk Level | **R1** (Read-Only, Low Risk) |
| Review Date | 2026-06-23 |
| Reviewed By | AgentHR Risk Board |

## Risk Profile

| Category | Rating | Rationale |
|----------|--------|-----------|
| Data Access | R1 | Reads input ticket text only. No file system scanning. |
| Modification | R1 | Produces text output. Does not modify any files, code, or system state. |
| Network | R1 | No network calls. Does not connect to ticketing systems. |
| Code Execution | R1 | No code execution. Operates entirely on text analysis. |
| Credential Exposure | R1 | Does not read, store, or transmit credentials. |
| Dependencies | R1 | Zero external dependencies. |

## Threat Model

### What could go wrong?

1. **Ticket misclassification.** A HIGH priority ticket is classified as LOW, delaying response. Mitigation: Output is labeled as suggestion; human review is required.

2. **Agent suggests compensation.** Despite rules, agent may generate text that appears to promise refunds or credits. Mitigation: System prompt prohibits promising compensation; labels output as non-binding.

3. **False escalation.** Agent may over-flag tickets as needing escalation, creating noise. Mitigation: Escalation is flagged with reasoning, not automatically executed.

4. **Privacy concern.** Users may input PII or sensitive customer data. Mitigation: The package stores nothing; data security is the user's platform responsibility.

5. **Bias in classification.** Agent may classify based on tone or wording rather than issue severity. Mitigation: System prompt instructs classification by impact, not tone.

### What cannot go wrong?

- The agent cannot modify tickets, send responses, or connect to any ticketing system.
- There are no credentials, tokens, or secrets in the package.
- The agent cannot approve refunds, compensation, or policy exceptions.
- The agent explicitly disclaims binding decisions.

## Professional Advice Boundary

This agent classifies customer tickets for routing suggestions. It does NOT make binding decisions about priority, compensation, service levels, or policy exceptions. All classifications must be reviewed by human supervisors before action. The agent does not replace human judgment, customer service training, or company policies.

## Safety Controls

| Control | Implementation |
|---------|---------------|
| Read-only permissions | Agent manifest restricts to `read:files` |
| No code execution | System prompt explicitly prohibits execution |
| No network | No HTTP, API, or socket operations |
| No compensation promises | Prohibited in system prompt |
| Escalation flagging | Flags issues requiring human judgment |
| Prominent disclaimer | Mandated in system prompt and output format |

## Incident Response

If the agent produces clearly incorrect or harmful classifications:
1. Cease use immediately.
2. Do not act on the classification.
3. Review the ticket manually.
4. Report at [AgentHR repository issues](https://github.com/example/agenthr/issues).

## Legal Notice

This agent is a ticket classification suggestion tool. It is not a substitute for trained customer service professionals, company policies, or legal compliance review. All customer service decisions must be made by qualified human agents.

## Approval

| Role | Date | Decision |
|------|------|----------|
| AgentHR Risk Board | 2026-06-23 | APPROVED for R1 classification |
