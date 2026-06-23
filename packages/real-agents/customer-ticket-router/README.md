# Customer Ticket Router

> Classifies customer service tickets by priority, responsible department, and suggested response template.

## Quick Start

```
/skill customer-ticket-router
<paste your customer ticket here>
```

## What It Does

| Feature | Description |
|---------|-------------|
| Priority Classification | CRITICAL / HIGH / MEDIUM / LOW based on impact |
| Department Routing | Maps to TECHNICAL_SUPPORT, BILLING, SALES, etc. |
| Response Template | Suggests appropriate template type |
| Compliance Flags | Flags legal, financial, safety, or privacy concerns |
| Escalation Detection | Identifies tickets needing human supervisor review |

## Trial Use Case

Seed users submit anonymized customer support tickets from their actual queue. The agent classifies them. Users compare with their team's own classification and evaluate:

- Accuracy of priority assignment
- Correctness of department routing
- Usefulness of compliance flags
- Whether the suggested template matches their workflow

## What to Ask Seed Users

- Was the priority classification accurate?
- Was the department routing correct?
- Were the compliance flags helpful?
- Did the agent miss any important signals in the ticket?
- Would this save time in your support workflow?
- Did the agent ever suggest something inappropriate (like promising compensation)?

## Compliance

This agent is designed with safety constraints:
- Will NOT promise compensation or make binding commitments
- Will NOT replace human final decision-making
- Will NOT make SLA commitments unless provided by the user
- Will NOT discriminate based on customer demographics
- Requires human review before any action is taken

## Output

- Priority: CRITICAL / HIGH / MEDIUM / LOW with rationale.
- Department: Primary and secondary departments for routing.
- Response Template: Suggested template type with key points and avoidance notes.
- Compliance Flags: Legal, financial, safety, or privacy flags with required actions.

## Disclaimer

This agent classifies and routes customer tickets based on provided text. It does NOT make binding decisions about compensation, service levels, or policy exceptions. All routing suggestions should be reviewed by human supervisors before action.

## Files

| File | Purpose |
|------|---------|
| agent.yaml | Agent manifest definition |
| system_prompt.md | The core ticket classification system prompt |
| workflow.md | Step-by-step classification process |
| install.md | Installation guide |
| risk_card.md | R1 risk classification |
| license.md | MIT License |
| examples/input.example.md | Example customer ticket for testing |
| examples/output.example.md | Example classification output |
| evals/eval_cases.json | 5 evaluation test cases |
| knowledge/README.md | Reference: classification patterns, priority heuristics |

## License

MIT
