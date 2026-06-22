# Agent Package Specification V0.2

## Overview

An Agent Package is a standardized directory structure that defines an AI agent for the AgentHR ecosystem. It contains everything needed to understand, validate, and deploy an agent — without executing any code.

## Package Structure

```
agent-package/
├── agent.yaml              # REQUIRED — manifest
├── README.md               # REQUIRED — human-readable description
├── system_prompt.md        # REQUIRED — core behavior definition
├── risk_card.md            # REQUIRED — risk assessment
├── workflow.md             # Optional — standard workflow
├── install.md              # Optional — setup instructions
├── license.md              # Optional — license file
├── examples/
│   ├── input.example.md    # Optional — sample input
│   └── output.example.md   # Optional — expected output
├── evals/
│   └── eval_cases.json     # Optional — evaluation cases
└── knowledge/
    └── README.md           # Optional — domain knowledge
```

## Required Files

| File | Purpose |
|------|---------|
| `agent.yaml` | Machine-readable manifest with metadata, permissions, and risk level |
| `README.md` | Human-readable description, usage, and warnings |
| `system_prompt.md` | The agent's core behavior definition (system prompt) |
| `risk_card.md` | Risk assessment including risk level, permissions, and safety notes |

## agent.yaml Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | ✅ | Unique package identifier (kebab-case) |
| `name` | string | ✅ | Human-readable name |
| `version` | string | ✅ | Semantic version (x.y.z) |
| `summary` | string | ✅ | One-line description |
| `roleCategory` | string | ✅ | Primary role (coding, documentation, etc.) |
| `industryCategory` | string | — | Target industry |
| `compatibleTools` | string[] | ✅ | Supported platforms (claude-code, cursor, dify, etc.) |
| `deliveryTypes` | string[] | ✅ | How the agent is delivered (skill, workflow, bot, etc.) |
| `riskLevel` | string | ✅ | R0, R1, R2, R3, or R4 |
| `permissions` | string[] | ✅ | Declared permission scopes |
| `author` | string | ✅ | Package author |
| `license` | string | ✅ | License identifier (MIT, Apache-2.0, etc.) |
| `minAgentHRVersion` | string | ✅ | Minimum AgentHR version required |
| `createdAt` | string | ✅ | ISO 8601 creation date |
| `updatedAt` | string | ✅ | ISO 8601 update date |
| `disabled` | boolean | — | Must be `true` for R3/R4 packages |
| `complianceNotes` | string | — | Compliance disclaimers (required for finance/healthcare/legal) |

## Risk Levels

| Level | Name | Permissions | V0.1 Status | Requirements |
|-------|------|-------------|-------------|--------------|
| R0 | Prompt Only | None | Available | Content review |
| R1 | Read-only | read:files, read:database | Available | Permission audit |
| R2 | Workspace Write | read:files, write:files, execute:code | Available | Sandbox isolation |
| R3 | External Action | +network:outbound, send:messages, call:api | Coming Soon | Auth + audit + human approval |
| R4 | Regulated | All above + manage:users, manage:billing | Disabled | Full compliance review |

## Permission Scopes

```
read:files        — Read local files
write:files       — Create/modify files in workspace
execute:code      — Run code in sandbox
network:outbound  — Make outbound HTTP requests
network:inbound   — Accept inbound connections
send:messages     — Send messages (email, chat, API)
call:api          — Call external APIs
access:database   — Read/write databases
manage:users      — Manage user accounts
manage:billing    — Access billing/payment systems
```

## Compatible Tools

```
claude-code, cursor, dify, coze, gpts, openclaw, mcp, langgraph-crewai
```

## Delivery Types

```
claude-code-skill, cursor-rule, dify-workflow, coze-bot, gpt-custom,
openclaw-skill, mcp-server, langgraph-graph, crewai-crew, prompt-only, markdown-spec
```

## Forbidden Content

Packages must NOT contain:

- `.env`, `.secrets`, `credentials`, `tokens` files
- Private keys (`.pem`, `id_rsa`, `id_ed25519`)
- Executable scripts (postinstall hooks, shell scripts)
- Dangerous commands (`curl | sh`, `rm -rf /`, `sudo`, `eval()`)
- API keys, passwords, or access tokens
- Malicious or obfuscated code

## Validation

Packages are validated using the local validator:

```bash
pnpm package:validate ./samples/agent-packages/code-review-agent
```

The validator checks:
1. Required files exist
2. agent.yaml is valid YAML with required fields
3. Risk level is valid (R0-R4)
4. R3/R4 packages have `disabled: true`
5. No forbidden file names
6. No dangerous script patterns in any file
7. Version format (semver check)
8. Permissions are declared

## Never-Execute Principle

AgentHR **never executes** any code, script, or command from an Agent Package. Validation is static analysis only. The validator reads file contents to scan for dangerous patterns but does not interpret, compile, or run them.

## Upload & Review (Future)

When AgentHR supports package uploads:
1. Package is uploaded as a directory or .zip
2. Server-side validator runs (same as local validator)
3. Human review required for R3/R4 packages
4. Compliance review required for finance/healthcare/legal
5. Package is published to the directory upon approval
