# Install: Construction Claim Reviewer

## Installation Methods

### Method A: Claude Code Skill

1. Copy the `system_prompt.md` content into a new file at:
   ```
   .claude/skills/construction-claim-reviewer.md
   ```

2. Reference the skill in your prompt:
   ```
   /skill construction-claim-reviewer
   <paste claim documentation here>
   ```

### Method B: System Prompt Reference

1. Add the following instruction to your CLAUDE.md or session prompt:
   ```
   Before processing any construction claim, invoke the Construction Claim Reviewer
   by referencing packages/real-agents/construction-claim-reviewer/system_prompt.md
   ```

2. Load the system prompt:
   ```
   Read the construction claim reviewer system prompt from
   packages/real-agents/construction-claim-reviewer/system_prompt.md
   and apply it to the following claim submission:
   ```

### Method C: Dify Plugin

1. In Dify, create a new "Agent" node.
2. Copy the content of `system_prompt.md` as the system prompt.
3. Configure the agent with `read:files` permission only.
4. Save as "Construction Claim Reviewer" template.

### Method D: Standalone Markdown Spec

Use the `system_prompt.md` and `workflow.md` as a process specification for
human-led claim reviews or as training material for project teams.

## Dependencies

- None. The reviewer operates on text input only.

## Verification

After installation, test with:
```
[Provide a short test claim with one missing document]
Can you review this construction claim using the construction-claim-reviewer?
```

Expected output: A structured review report with document checklist and risk points.
The disclaimer must be prominently displayed.
