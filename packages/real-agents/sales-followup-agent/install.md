# Install: Sales Follow-up Agent

## Installation Methods

### Method A: Claude Code Skill
1. Copy the `system_prompt.md` content into:
   ```
   .claude/skills/sales-followup-agent.md
   ```
2. Use in your prompt:
   ```
   /skill sales-followup-agent
   Customer: Acme Corp, Stage: QUOTE_SENT, Product: Enterprise SaaS
   ```

### Method B: System Prompt Reference
1. Add to your CLAUDE.md or session prompt:
   ```
   Before generating sales follow-ups, invoke the Sales Follow-up Agent
   by referencing packages/real-agents/sales-followup-agent/system_prompt.md
   ```

### Method C: Cursor Agent
1. In Cursor, create a new agent.
2. Paste `system_prompt.md` as agent instructions.
3. Configure read-only permissions.
4. Save as "Sales Follow-up Agent".

### Method D: Dify Agent
1. In Dify, create a new Agent node.
2. Copy `system_prompt.md` as the system prompt.
3. Set permissions to `read:files` only.
4. Save as "Sales Follow-up Agent" template.

## Dependencies
- None. Operates on text input only.

## Verification
After installation, test with:
```
Customer: SmallRetail Co., interested in POS system. Stage: QUOTE_SENT, 5 days ago. Quote: Standard POS + payment terminal, $299/mo. Customer asked about setup time and training. No objections raised.
```
Expected output: Follow-up strategy with goal of confirming receipt and addressing setup/training questions. Script variants with different tones. No high-pressure tactics.
