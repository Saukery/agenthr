# Quote Comparison Agent

> Compares multiple supplier quotes across price, delivery, payment terms, risk items, and missing information.

## Quick Start

```
/skill quote-comparison-agent
<paste 2-3 supplier quotes here>
```

## What It Does

| Feature | Description |
|---------|-------------|
| Price Comparison | Side-by-side total price, breakdown, hidden costs |
| Delivery Terms | Timeline, shipping, installation, acceptance |
| Payment Terms | Schedule, deposit, late payment, early payment discounts |
| Warranty & Support | Period coverage, post-warranty, SLA response times |
| Risk Flags | Missing info, ambiguous terms, unusual provisions |
| Key Differences | Highlights meaningful gaps between quotes |

## Trial Use Case

Seed users submit 2-3 anonymized supplier quotes from a real procurement scenario. The agent produces a comparison. Users evaluate:

- Accuracy of price and term extraction
- Usefulness of key differences identification
- Quality of risk flags
- Whether missing information was correctly identified

## What to Ask Seed Users

- Was the comparison table clear and accurate?
- Were the key differences relevant to your decision?
- Did the risk flags catch issues you noticed?
- Was there any critical dimension not covered?
- Would you use this before your procurement review meeting?
- Did the agent ever seem to favor one supplier over another?

## Compliance

This agent is designed with safety constraints:
- Will NOT make procurement decisions or recommend a supplier
- Will NOT provide legal conclusions or contract interpretation
- Will NOT evaluate supplier trustworthiness or reliability
- Will NOT fabricate missing information
- Requires human review before any purchasing decision

## Output

- Comparison Table: Price, delivery, payment, warranty across all quotes.
- Key Differences: Meaningful gaps with impact assessment.
- Risk Flags: Missing or ambiguous information per quote.
- Missing Information: Explicitly noted for each quote.

## Disclaimer

This agent compares supplier quotes for informational purposes. It does NOT make procurement decisions, provide legal conclusions, or evaluate supplier suitability. All comparisons are suggestions and must be reviewed by qualified procurement professionals before any purchasing decision.

## Files

| File | Purpose |
|------|---------|
| agent.yaml | Agent manifest definition |
| system_prompt.md | The core comparison system prompt |
| workflow.md | Step-by-step comparison process |
| install.md | Installation guide |
| risk_card.md | R1 risk classification |
| license.md | MIT License |
| examples/input.example.md | Example supplier quotes for testing |
| examples/output.example.md | Example comparison output |
| evals/eval_cases.json | 5 evaluation test cases |
| knowledge/README.md | Reference: comparison dimensions, risk patterns |

## License

MIT
