# Risk Card: Quote Comparison Agent

## Classification

| Field | Value |
|-------|-------|
| Agent ID | quote-comparison-agent |
| Risk Level | **R1** (Read-Only, Low Risk) |
| Review Date | 2026-06-23 |
| Reviewed By | AgentHR Risk Board |

## Risk Profile

| Category | Rating | Rationale |
|----------|--------|-----------|
| Data Access | R1 | Reads input quote text only. No file system scanning. |
| Modification | R1 | Produces text output. Does not modify any files, code, or system state. |
| Network | R1 | No network calls. Fully offline. |
| Code Execution | R1 | No code execution. Operates entirely on text analysis. |
| Credential Exposure | R1 | Does not read, store, or transmit credentials. |
| Dependencies | R1 | Zero external dependencies. |

## Threat Model

### What could go wrong?

1. **User relies on comparison as procurement decision.** The agent objectively compares quotes, but any comparison can be misinterpreted as favoring one supplier. Mitigation: System prompt prohibits making procurement recommendations.

2. **Missing information not flagged.** If the agent misses a critical dimension not present in a quote, the user may not notice. Mitigation: Explicit "Not stated" entries for missing dimensions.

3. **Incorrect price comparison.** Different pricing structures (one-time vs subscription, bundled vs line-item) may be compared incorrectly. Mitigation: Agent states assumptions and flags structural differences.

4. **User inputs confidential pricing data.** Quote data may be sensitive. Mitigation: The package stores nothing; data security is the user's platform responsibility.

5. **False sense of completeness.** The comparison may not cover all relevant factors (supplier stability, references, past performance). Mitigation: Disclaimer states the comparison is not a full supplier evaluation.

### What cannot go wrong?

- The agent cannot make procurement decisions or choose a supplier.
- There are no credentials, tokens, or secrets in the package.
- The agent cannot send quotes or communicate with suppliers.
- The agent explicitly disclaims legal conclusions and financial advice.

## Professional Advice Boundary

This agent compares supplier quotes for informational purposes. It does NOT provide procurement advice, legal conclusions, supplier evaluation, or financial recommendations. All purchasing decisions must be made by qualified procurement professionals considering factors beyond what is captured in this comparison (supplier reliability, past performance, strategic fit, etc.).

## Safety Controls

| Control | Implementation |
|---------|---------------|
| Read-only permissions | Agent manifest restricts to `read:files` |
| No code execution | System prompt explicitly prohibits execution |
| No network | No HTTP, API, or socket operations |
| No procurement decisions | Prohibited in system prompt |
| Missing information flagged | "Not stated" explicitly noted |
| Prominent disclaimer | Mandated in system prompt and output format |

## Incident Response

If the agent produces clearly incorrect comparisons:
1. Cease use immediately.
2. Do not base procurement decisions on the comparison.
3. Verify all data against original quotes.
4. Report at [AgentHR repository issues](https://github.com/example/agenthr/issues).

## Legal Notice

This agent is a quote comparison tool. It is not a substitute for professional procurement, legal review, or financial analysis. All purchasing decisions should be made by qualified professionals based on comprehensive evaluation.

## Approval

| Role | Date | Decision |
|------|------|----------|
| AgentHR Risk Board | 2026-06-23 | APPROVED for R1 classification |
