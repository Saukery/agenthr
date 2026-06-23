# Install: Quote Comparison Agent

## Installation Methods

### Method A: Claude Code Skill
1. Copy the `system_prompt.md` content into:
   ```
   .claude/skills/quote-comparison-agent.md
   ```
2. Use in your prompt:
   ```
   /skill quote-comparison-agent
   <paste 2-3 supplier quotes>
   ```

### Method B: System Prompt Reference
1. Add to your CLAUDE.md or session prompt:
   ```
   Before comparing supplier quotes, invoke the Quote Comparison Agent
   by referencing packages/real-agents/quote-comparison-agent/system_prompt.md
   ```

### Method C: Cursor Agent
1. In Cursor, create a new agent.
2. Paste `system_prompt.md` as agent instructions.
3. Configure read-only permissions.
4. Save as "Quote Comparison Agent".

### Method D: Dify Agent
1. In Dify, create a new Agent node.
2. Copy `system_prompt.md` as the system prompt.
3. Set permissions to `read:files` only.
4. Save as "Quote Comparison Agent" template.

## Dependencies
- None. Operates on text input only.

## Verification
After installation, test with:
```
Quote A — Supplier: TechServ Co., $45,000, delivery 8 weeks, payment 50% upfront / 50% on delivery, warranty 12 months.
Quote B — Supplier: CloudStack Ltd., $52,000, delivery 6 weeks, payment net 30 after acceptance, warranty 24 months.
```
Expected output: Side-by-side comparison with key differences highlighted. Risk flags for missing information (shipping terms, support SLA). No procurement recommendation.
