# Contract Risk Summarizer

> Extracts key terms, identifies asymmetric clauses, and summarizes contract risks. Does NOT provide legal opinions.

## Quick Start

```
/skill contract-risk-summarizer
<paste your contract text here>
```

## What It Extracts

| Dimension | Description |
|-----------|-------------|
| Parties & Date | Full legal names, effective date, governing law |
| Payment Terms | Contract value, payment schedule, late payment penalties, currency |
| Delivery / Scope / Acceptance | Deliverables, acceptance criteria, timeline, delay penalties |
| Liability & Indemnification | Liability cap, exclusions, indemnity scope and triggers |
| Intellectual Property | Background/foreground IP ownership, license grants, IP warranties |
| Confidentiality & Data | Confidentiality duration, exceptions, data breach obligations |
| Termination | Notice periods, cure periods, post-termination obligations |
| Dispute Resolution | Governing law, venue, arbitration rules, multi-tiered process |
| Insurance | Required coverage types and minimum limits |

## Output

- **Overall Risk Level**: LOW, MEDIUM, or HIGH
- **Risk Findings**: Each with severity, clause reference, implication, and modification suggestion
- **Modification Priorities**: HIGH (must fix), MEDIUM (should fix), LOW (nice to fix)

## Disclaimer

> **This agent provides information organization and risk identification only. It does NOT constitute legal advice, contract review, or legal opinions. All outputs must be reviewed by qualified legal professionals before use in any decision-making context.**

## Files

| File | Purpose |
|------|---------|
| `agent.yaml` | Agent manifest definition |
| `system_prompt.md` | The core summarizer system prompt |
| `workflow.md` | Step-by-step extraction process |
| `install.md` | Installation guide |
| `risk_card.md` | R1 risk classification |
| `license.md` | MIT License |
| `examples/input.example.md` | Example contract for testing |
| `examples/output.example.md` | Example summary report |
| `evals/eval_cases.json` | 5 evaluation test cases |
| `knowledge/README.md` | Reference: common risk patterns, standard clauses |

## Trial Use Case

Seed users paste a contract excerpt (non-confidential or anonymized). The agent extracts key terms and flags risks. User compares with their own reading.

## What to Ask Seed Users

- Did the summary capture the terms you care about?
- Were the risk flags actionable?
- Would you use this before sending to legal?

## License

MIT
