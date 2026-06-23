# Install: Meeting Notes Action Agent

## Installation Methods

### Method A: Claude Code Skill
1. Copy the `system_prompt.md` content into:
   ```
   .claude/skills/meeting-notes-action-agent.md
   ```
2. Use in your prompt:
   ```
   /skill meeting-notes-action-agent
   <paste meeting notes here>
   ```

### Method B: System Prompt Reference
1. Add to your CLAUDE.md or session prompt:
   ```
   Before processing meeting notes, invoke the Meeting Notes Action Agent
   by referencing packages/real-agents/meeting-notes-action-agent/system_prompt.md
   ```
2. Load:
   ```
   Read the meeting notes action agent system prompt from
   packages/real-agents/meeting-notes-action-agent/system_prompt.md
   and apply it to the following notes:
   ```

### Method C: Cursor Agent
1. In Cursor, create a new agent.
2. Paste the content of `system_prompt.md` as the agent instructions.
3. Configure permissions: read-only.
4. Save as "Meeting Notes Action Agent".

### Method D: Dify Agent
1. In Dify, create a new Agent node.
2. Copy `system_prompt.md` as the system prompt.
3. Set permissions to `read:files` only.
4. Add the disclaimer as an opening message.
5. Save as "Meeting Notes Action Agent" template.

## Dependencies
- None. Operates on text input only.

## Verification
After installation, test with:
```
Team standup notes: Alice working on login bug (done by Friday). Bob will update API docs. Charlie looking into deployment pipeline. We should also fix the caching issue but no one assigned.
```
Expected output: Structured list with 3 action items, 1 UNASSIGNED, 1 deadline, "caching issue" flagged as unclear_owner risk.
