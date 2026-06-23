# Install: Contract Risk Summarizer

## Installation Methods

### Method A: Claude Code Skill

1. Copy the `system_prompt.md` content into a new file at:
   ```
   .claude/skills/contract-risk-summarizer.md
   ```

2. Reference the skill in your prompt:
   ```
   /skill contract-risk-summarizer
   <paste contract text here>
   ```

### Method B: System Prompt Reference

1. Add the following instruction to your CLAUDE.md or session prompt:
   ```
   Before reviewing any contract text, invoke the Contract Risk Summarizer
   by referencing packages/real-agents/contract-risk-summarizer/system_prompt.md
   ```

2. Load the system prompt:
   ```
   Read the contract risk summarizer system prompt from
   packages/real-agents/contract-risk-summarizer/system_prompt.md
   and apply it to the following contract:
   ```

### Method C: GPT Custom Agent

1. Create a new GPT in ChatGPT.
2. In "Instructions" paste the `system_prompt.md` content.
3. In "Knowledge" optionally add the `knowledge/README.md` reference.
4. Add the disclaimer from `agent.yaml` as the GPT's bio.
5. Configure capabilities: no web browsing, no DALL-E, no code interpreter (text only).
6. Save as "Contract Risk Summarizer".

### Method D: Dify Plugin

1. In Dify, create a new "Agent" node.
2. Copy the content of `system_prompt.md` as the system prompt.
3. Configure the agent with `read:files` permission only.
4. Add the disclaimer as an opening message.
5. Save as "Contract Risk Summarizer" template.

## Dependencies

- None. The summarizer operates on text input only.

## Verification

After installation, test with:
```
Party A: TechCorp Inc. Party B: ClientCo Ltd.
Payment: 30 days net.
Liability cap: total contract value.
Termination: 30 days notice.
[Provide a short test contract clause]
Can you summarize the risks using the contract-risk-summarizer?
```

Expected output: Structured summary with extracted terms, risk findings, and disclaimer.
The disclaimer must be prominently displayed.
