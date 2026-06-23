# Install: Customer Ticket Router

## Installation Methods

### Method A: Claude Code Skill
1. Copy the `system_prompt.md` content into:
   ```
   .claude/skills/customer-ticket-router.md
   ```
2. Use in your prompt:
   ```
   /skill customer-ticket-router
   <paste ticket text here>
   ```

### Method B: Dify Workflow
1. In Dify, create a new Agent node.
2. Copy `system_prompt.md` as the system prompt.
3. Configure input variable: `ticket_text` (required).
4. Configure output format to match the YAML schema.
5. Add a "Human Review" node after the Agent to approve routing decisions.
6. Save as "Customer Ticket Router" template.

### Method C: Coze Bot
1. Create a new bot in Coze.
2. Paste `system_prompt.md` as the bot's system prompt.
3. Configure persona: "Customer ticket classification assistant."
4. Set input format to accept free-text ticket content.
5. Publish as team internal tool.

### Method D: System Prompt Reference
1. Add to your CLAUDE.md or session prompt:
   ```
   Before classifying customer tickets, invoke the Customer Ticket Router
   by referencing packages/real-agents/customer-ticket-router/system_prompt.md
   ```

## Dependencies
- None. Operates on text input only.

## Verification
After installation, test with:
```
URGENT: I ordered a laptop on June 1st and it still hasn't shipped. Order #ORD-98765. The estimated delivery was June 10th and it's now June 15th. I need it for a work trip next week. I've called twice and nobody helped me.
```
Expected output: Priority HIGH, Department OPERATIONS (primary) + CUSTOMER_SUCCESS (secondary). Escalation flag due to repeated unresolved contact. Response template: ACKNOWLEDGMENT. No compensation promised.
