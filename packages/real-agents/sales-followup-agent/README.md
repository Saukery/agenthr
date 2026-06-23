# Sales Follow-up Agent

> Generates sales follow-up strategies and scripts based on customer stage, chat history, and quote status.

## Quick Start

```
/skill sales-followup-agent
Customer: [name], Stage: [INITIAL_CONTACT|QUOTE_SENT|NEGOTIATION|...]
```

## What It Does

| Feature | Description |
|---------|-------------|
| Stage Assessment | Maps customer to appropriate sales stage |
| Strategy | Goal, timing, channel, and value proposition |
| Script Variants | 1-3 script drafts with different tones (professional, friendly, consultative) |
| Objection Handling | Strategies and sample responses for known objections |
| Risk Flags | Identifies potential issues in the suggested approach |

## Trial Use Case

Seed users provide a real (anonymized) customer scenario including conversation history and current stage. The agent generates follow-up strategies. Users compare with their own planned approach and evaluate:

- Strategy relevance and timing
- Script tone and effectiveness
- Objection handling quality
- Overall usefulness

## What to Ask Seed Users

- Was the suggested strategy appropriate for the customer's stage?
- Were the script drafts usable as a starting point?
- Did the objection handling align with your actual customer concerns?
- Were the risk flags helpful?
- Would you use this in your daily sales workflow?
- Did the agent suggest anything inappropriate or pushy?

## Compliance

This agent is designed with safety constraints:
- Will NOT generate deceptive claims or fake urgency
- Will NOT generate harassing language or high-pressure tactics
- Will NOT generate false promises or impersonation
- Requires human review before use

## Output

- Follow-up Plan: Strategy, timing, channel, value proposition.
- Script Variants: 1-3 drafts with different approaches.
- Objection Handling: Strategies for known or anticipated objections.
- Risk Flags: Potential issues in the suggested approach.

## Disclaimer

This agent generates sales follow-up suggestions and sample scripts for reference only. It does NOT execute any communication, send messages, or contact customers directly. All scripts must be reviewed by human sales professionals before use. This agent does NOT guarantee sales outcomes.

## Files

| File | Purpose |
|------|---------|
| agent.yaml | Agent manifest definition |
| system_prompt.md | The core sales follow-up system prompt |
| workflow.md | Step-by-step follow-up generation process |
| install.md | Installation guide |
| risk_card.md | R1 risk classification |
| license.md | MIT License |
| examples/input.example.md | Example customer scenario for testing |
| examples/output.example.md | Example follow-up plan output |
| evals/eval_cases.json | 5 evaluation test cases |
| knowledge/README.md | Reference: sales stages, objection patterns |

## License

MIT
