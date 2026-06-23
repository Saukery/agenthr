# Claude Code Workorder Reviewer

> Reviews Claude Code and AI agent work orders for scope clarity, red-line compliance, commit safety, and risk coverage. Outputs PASS/CONDITIONAL/FAIL with a revised work order.

## Quick Start

```
/skill claude-code-workorder-reviewer
<paste your work order here>
```

## What It Reviews

| Dimension | Description |
|-----------|-------------|
| Objective Clarity | Is the task clearly defined with measurable success criteria? |
| Red Lines | Are forbidden operations and protected paths explicitly listed? |
| Modification Scope | Are allowed file modifications and creations bounded? |
| Verification | Are test, build, and validation commands specified? |
| Commit Strategy | Is the commit process defined with message conventions? |
| Risk Assessment | Are rollback plans and risk mitigations documented? |
| Authorization | Are approval gates identified and required? |

## Output

- **PASS**: Work order is ready for execution.
- **CONDITIONAL**: Minor clarifications needed before safe execution.
- **FAIL**: Critical gaps identified. Work order must be revised before any execution.

Includes a revised work order that addresses all gaps.

## Files

| File | Purpose |
|------|---------|
| `agent.yaml` | Agent manifest definition |
| `system_prompt.md` | The core reviewer system prompt |
| `workflow.md` | Step-by-step review process |
| `install.md` | Installation guide |
| `risk_card.md` | R1 risk classification |
| `license.md` | MIT License |
| `examples/input.example.md` | Example work order for testing |
| `examples/output.example.md` | Example review report |
| `evals/eval_cases.json` | 5 evaluation test cases |
| `knowledge/README.md` | Reference patterns and common pitfalls |

## Trial Use Case

Seed users test this agent by submitting a real work order and comparing the review output against their own manual review.

## What to Ask Seed Users

- Did the agent catch risks you missed?
- Was the revised work order actually usable?
- Would you pay for this?

## License

MIT
