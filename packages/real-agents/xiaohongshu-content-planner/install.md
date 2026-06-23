# Install: Xiaohongshu Content Planner

## Installation Methods

### Method A: Claude Code Skill
1. Copy the `system_prompt.md` content into:
   ```
   .claude/skills/xiaohongshu-content-planner.md
   ```
2. Use in your prompt:
   ```
   /skill xiaohongshu-content-planner
   Product: organic lip balm, Target: women 22-30
   ```

### Method B: GPT Custom Agent
1. Create a new GPT in ChatGPT.
2. In "Instructions" paste the `system_prompt.md` content.
3. In "Knowledge" optionally add `knowledge/README.md`.
4. Configure capabilities: no web browsing, no DALL-E, no code interpreter.
5. Save as "Xiaohongshu Content Planner".

### Method C: Coze Bot
1. Create a new bot in Coze.
2. Paste `system_prompt.md` as the bot's system prompt.
3. Configure persona description: "Xiaohongshu content planning assistant."
4. Set to text-only output mode.
5. Publish as internal tool.

### Method D: System Prompt Reference
1. Add to your CLAUDE.md or session prompt:
   ```
   Before generating content plans, invoke the Xiaohongshu Content Planner
   by referencing packages/real-agents/xiaohongshu-content-planner/system_prompt.md
   ```

## Dependencies
- None. Operates on text input only.

## Verification
After installation, test with:
```
Product: Organic face moisturizer for sensitive skin. Target: women 25-35 in China who prefer clean beauty. Preferred style: educational + personal experience.
```
Expected output: Content plan with 3-5 post ideas, each with title variants, outline, cover copy, and comment prompts. No false efficacy claims.
