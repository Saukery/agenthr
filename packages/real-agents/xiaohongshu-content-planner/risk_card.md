# Risk Card: Xiaohongshu Content Planner

## Classification

| Field | Value |
|-------|-------|
| Agent ID | xiaohongshu-content-planner |
| Risk Level | **R1** (Read-Only, Low Risk) |
| Review Date | 2026-06-23 |
| Reviewed By | AgentHR Risk Board |

## Risk Profile

| Category | Rating | Rationale |
|----------|--------|-----------|
| Data Access | R1 | Reads input product/topic info only. No file system scanning. |
| Modification | R1 | Produces text output. Does not modify any files, code, or system state. |
| Network | R1 | No network calls. Fully offline. |
| Code Execution | R1 | No code execution. Operates entirely on text generation. |
| Credential Exposure | R1 | Does not read, store, or transmit credentials. |
| Dependencies | R1 | Zero external dependencies. |

## Threat Model

### What could go wrong?

1. **Agent generates non-compliant content.** Despite compliance rules, the agent could produce exaggerated efficacy claims or false health statements. Mitigation: Compliance rules in system prompt are mandatory; output must be reviewed before publishing.

2. **User publishes generated content without review.** Content plans are drafts, not final copy. Mitigation: Disclaimer in every output requiring human review.

3. **Agent makes unsubstantiated claims.** If the user provides insufficient product information, the agent may fabricate benefits. Mitigation: System prompt prohibits fabricated data and requires citation for claims.

4. **Cultural or language insensitivity.** Tone or references may not resonate with the target audience. Mitigation: Human review required; agent provides suggestions, not final copy.

5. **Copyright concerns.** Generated titles or hooks may unintentionally resemble existing content. Mitigation: Agent does not access or reference existing copyrighted content.

### What cannot go wrong?

- The agent cannot publish content, post to Xiaohongshu, or interact with any platform.
- There are no credentials, tokens, or secrets in the package.
- The agent cannot make purchasing decisions or financial transactions.
- The agent explicitly prohibits illegal advertising and false claims.

## Professional Advice Boundary

This agent generates content planning suggestions for informational and creative purposes. It does NOT provide marketing strategy, legal compliance certification, or regulatory approval. All content must be reviewed by qualified marketing professionals and legal counsel (where applicable) before publication. This agent does not replace professional marketing strategy, brand guidelines, or compliance review.

## Safety Controls

| Control | Implementation |
|---------|---------------|
| Read-only permissions | Agent manifest restricts to `read:files` |
| No code execution | System prompt explicitly prohibits execution |
| No network | No HTTP, API, or socket operations |
| Compliance rules | System prompt has explicit prohibited content list |
| Mandatory disclaimer | Included in every output |
| No platform posting | Agent cannot post to Xiaohongshu or any platform |

## Incident Response

If the agent produces non-compliant or harmful content:
1. Cease use immediately.
2. Do not publish or distribute the content.
3. Report the incident at [AgentHR repository issues](https://github.com/example/agenthr/issues).

## Legal Notice

This agent is a content planning tool. It is not a substitute for professional marketing advice, regulatory compliance review, or legal counsel. All generated content must be reviewed for platform policy compliance and local regulations before publication.

## Approval

| Role | Date | Decision |
|------|------|----------|
| AgentHR Risk Board | 2026-06-23 | APPROVED for R1 classification |
