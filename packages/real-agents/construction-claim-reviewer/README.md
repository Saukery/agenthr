# Construction Claim Reviewer

> Reviews construction visa claims and variation orders for document completeness, contract compliance, and risk identification. Does NOT provide legal opinions.

## Quick Start

```
/skill construction-claim-reviewer
<paste your claim documentation here>
```

## What It Reviews

| Dimension | Description |
|-----------|-------------|
| Contract Basis | Governing contract identification, applicable clauses, contract sum |
| Claim Identification | Claim type, period, reference number consistency |
| Quantity / Scope Evidence | BOQ references, measurement sheets, supporting photos/RFIs |
| Site Records | Daily diaries, progress reports, delay logs, weather records |
| Timeline | Baseline programme, critical path impact, milestone dates |
| Cost / Amount Breakdown | Detailed breakdown, rate consistency, preliminaries & overhead |
| Certification History | Previous certificate reference, amount reconciliation |

## Output

- **COMPLETE**: All dimensions covered. Ready for professional QS review.
- **INCOMPLETE**: One or more items missing but can be reasonably requested.
- **CRITICAL_GAPS**: Fundamental information missing. High risk of claim rejection.

## Disclaimer

> **This agent provides document completeness review only. It does NOT constitute legal advice, contract interpretation, or construction claim adjudication. All outputs must be reviewed by qualified construction professionals before use.**

## Files

| File | Purpose |
|------|---------|
| `agent.yaml` | Agent manifest definition |
| `system_prompt.md` | The core reviewer system prompt |
| `workflow.md` | Step-by-step review process |
| `install.md` | Installation guide |
| `risk_card.md` | R1 risk classification |
| `license.md` | MIT License |
| `examples/input.example.md` | Example claim for testing |
| `examples/output.example.md` | Example review report |
| `evals/eval_cases.json` | 5 evaluation test cases |
| `knowledge/README.md` | Reference: FIDIC/NEC, common claim types |

## Trial Use Case

Seed users submit a real (or anonymized) visa/claim document set. The agent checks completeness and flags gaps. User compares against their own checklist.

## What to Ask Seed Users

- Did the agent find gaps you would have missed?
- Was the output format usable by your project team?
- Would this replace your current manual check?

## License

MIT
