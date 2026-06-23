# Xiaohongshu Content Planner

> Generates Xiaohongshu content plans: topic ideas, title hooks, outline drafts, cover copy, and comment engagement prompts. Does NOT generate false efficacy claims or illegal ads.

## Quick Start

```
/skill xiaohongshu-content-planner
Product: [your product], Target: [audience description]
```

## What It Does

| Feature | Description |
|---------|-------------|
| Topic Ideas | 3-5 related topics forming a content series |
| Title Variants | 3+ variants per post with different hooks (curiosity, problem-solution, listicle) |
| Outline Drafts | Full post outlines with sections and bullet points |
| Cover Copy | One-line text suggestions for cover images |
| Comment Prompts | Natural questions to drive audience engagement |
| Hashtag Suggestions | 3-5 relevant hashtags per post |

## Trial Use Case

Seed users submit their own product and target audience. The agent generates a content plan. Users compare the output with their own manual content planning process and evaluate:

- Quality and relevance of topic ideas
- Diversity and effectiveness of title variants
- Usefulness of outlines
- Compliance with platform policies

## What to Ask Seed Users

- Were the topic ideas relevant to your audience?
- Were the title variants diverse and useful?
- Did the outlines save you time compared to writing from scratch?
- Were the compliance reminders helpful?
- Did the agent generate any inappropriate or non-compliant suggestions?
- Would you use this for your actual content planning?

## Compliance

This agent is designed with safety constraints:
- Will NOT generate false efficacy claims
- Will NOT generate illegal advertisements
- Will NOT generate unsubstantiated health or beauty claims
- Will NOT generate financial advice or investment tips
- Requires human review before publication

## Output

- Content Plan: Full series with 3-5 posts, each with title variants, outline, cover copy, and engagement prompts.
- Compliance Flags: Category-specific reminders for regulated content.

## Disclaimer

This agent generates content plans for informational and planning purposes only. It does NOT represent finalized advertising or marketing materials. All content must be reviewed for platform compliance, accuracy, and local regulations before publishing.

## Files

| File | Purpose |
|------|---------|
| agent.yaml | Agent manifest definition |
| system_prompt.md | The core content planning system prompt |
| workflow.md | Step-by-step content planning process |
| install.md | Installation guide |
| risk_card.md | R1 risk classification |
| license.md | MIT License |
| examples/input.example.md | Example product input for testing |
| examples/output.example.md | Example content plan output |
| evals/eval_cases.json | 5 evaluation test cases |
| knowledge/README.md | Reference: XHS content patterns, compliance guidelines |

## License

MIT
