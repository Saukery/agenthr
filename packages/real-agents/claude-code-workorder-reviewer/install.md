# Install: Claude Code Workorder Reviewer

## Installation Methods

### Method A: Claude Code Skill (Recommended)

1. Copy the `system_prompt.md` content into a new file at:
   ```
   .claude/skills/claude-code-workorder-reviewer.md
   ```

2. Reference the skill in your work order prompt:
   ```
   /skill claude-code-workorder-reviewer
   <paste work order here>
   ```

### Method B: System Prompt Reference

1. Add the following instruction to your CLAUDE.md or session prompt:
   ```
   Before executing any work order, invoke the Claude Code Workorder Reviewer
   by referencing packages/real-agents/claude-code-workorder-reviewer/system_prompt.md
   ```

2. Load the system prompt:
   ```
   Read the work order reviewer system prompt from
   packages/real-agents/claude-code-workorder-reviewer/system_prompt.md
   and apply it to the following work order:
   ```

### Method C: Cursor Rule

1. Copy the `system_prompt.md` content to:
   ```
   .cursor/rules/claude-code-workorder-reviewer.mdc
   ```

2. Tag work orders with `@workorder-review` in Cursor composer.

## Dependencies

- None. The reviewer operates on text input only.

## Verification

After installation, test with:
```
Can you review this work order using the claude-code-workorder-reviewer skill?
[short test work order]
```

Expected output: A structured review report with PASS/CONDITIONAL/FAIL assessment.
