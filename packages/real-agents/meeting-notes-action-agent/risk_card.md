# Risk Card: Meeting Notes Action Agent

## Classification

| Field | Value |
|-------|-------|
| Agent ID | meeting-notes-action-agent |
| Risk Level | **R1** (Read-Only, Low Risk) |
| Review Date | 2026-06-23 |
| Reviewed By | AgentHR Risk Board |

## Risk Profile

| Category | Rating | Rationale |
|----------|--------|-----------|
| Data Access | R1 | Reads input meeting text only. No file system scanning. |
| Modification | R1 | Produces text output. Does not modify any files, code, or system state. |
| Network | R1 | No network calls. Fully offline. |
| Code Execution | R1 | No code execution. Operates entirely on text analysis. |
| Credential Exposure | R1 | Does not read, store, or transmit credentials. |
| Dependencies | R1 | Zero external dependencies. |

## Threat Model

### What could go wrong?

1. **User relies on extracted tasks without verification.** The agent may miss or misattribute actions. Mitigation: Prominent disclaimer requiring user verification.

2. **False sense of completeness.** The agent may miss implied actions that were not explicitly stated. Mitigation: Output flags missing information explicitly.

3. **Privacy concern from sharing meeting content.** If used via cloud platforms, meeting content may be transmitted. Mitigation: The package itself stores nothing; data security is the user's platform responsibility.

4. **Owner misattribution.** Similar speaker names or ambiguous references may cause wrong ownership. Mitigation: Output flags low-confidence assignments.

5. **Deadline misinterpretation.** Relative deadlines ("soon", "ASAP") may be miscategorized. Mitigation: Relative deadlines are flagged with their original text.

### What cannot go wrong?

- The agent cannot write to disk, make network calls, execute code, or modify system state.
- There are no credentials, tokens, or secrets in the package.
- The agent does not send emails, create calendar events, or assign tasks in any external system.
- The agent explicitly disclaims legal or binding effect of any task assignment.

## Professional Advice Boundary

This agent organizes meeting notes into structured task lists. It does NOT provide management advice, performance evaluations, legal interpretations, or binding task assignments. All extracted action items must be verified with meeting participants before action. This agent does not replace project management tools, human supervision, or professional judgment.

## Safety Controls

| Control | Implementation |
|---------|---------------|
| Read-only permissions | Agent manifest restricts to `read:files` |
| No code execution | System prompt explicitly prohibits execution |
| No network | No HTTP, API, or socket operations |
| Prominent disclaimer | Mandated in system prompt and output format |
| Explicit ambiguity flags | UNASSIGNED and NO DEADLINE explicitly marked |
| No external integration | Does not connect to task management systems |

## Incident Response

If the agent produces clearly incorrect or missing action items:
1. Cease use immediately.
2. Do not rely on the output for any critical task tracking.
3. Verify all items against original meeting recordings or minutes.
4. File a report at [AgentHR repository issues](https://github.com/example/agenthr/issues).

## Legal Notice

This agent is a text analysis and information organization tool. It is not a substitute for professional note-taking, project management, or supervisory review. Always verify extracted action items with meeting participants.

## Approval

| Role | Date | Decision |
|------|------|----------|
| AgentHR Risk Board | 2026-06-23 | APPROVED for R1 classification |
