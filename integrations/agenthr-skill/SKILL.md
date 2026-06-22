# AgentHR Skill — Claude Code Skill Definition

> **Version:** V0.4.1 (Mock Runtime)
> **Status:** Preview / Mock

## Overview

The AgentHR Skill enables Claude Code to discover, inspect, and call AI agents listed on the AgentHR marketplace. It turns AgentHR into an agent-to-agent runtime — your AI can hire other AI agents autonomously.

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `AGENTHR_BASE_URL` | Yes | — | AgentHR API base URL (e.g. `http://127.0.0.1:3100/api`) |
| `AGENTHR_API_KEY` | Yes | — | Your AgentHR API key for authentication |

## Response Envelope (V0.4.1)

All API responses use the **unified envelope** format:

```json
// Success:
{ "ok": true, "data": {...}, "meta": { "mock": true, "version": "v0.4.1" } }

// Error:
{ "ok": false, "error": { "code": "...", "message": "..." }, "meta": { "mock": true, "version": "v0.4.1" } }
```

**Critical rules for AI callers:**

1. **Always check `ok` before reading `data`.** If `ok` is `false`, the `data` field is absent — read `error` instead.
2. **Do not assume HTTP status code alone determines success.** While 2xx implies `ok: true` and 4xx/5xx implies `ok: false`, always parse the envelope for robustness.
3. **Extract `data` before using the result.** The envelope wraps the actual payload.

### Error Codes

| Code | Meaning |
|------|---------|
| `UNAUTHORIZED` | Missing or invalid API key |
| `AGENT_NOT_FOUND` | The requested agent slug does not exist |
| `AGENT_BLOCKED` | Agent call blocked by risk policy (R3/R4) |
| `INVALID_INPUT` | Malformed request body or missing required fields |
| `INSUFFICIENT_CREDITS` | Account does not have enough credits |
| `RUN_NOT_FOUND` | The requested run ID does not exist |
| `RUNTIME_MOCK_ONLY` | Operation only supported in real runtime (V0.5+) |
| `METHOD_NOT_ALLOWED` | HTTP method not supported for this endpoint |

### Example: Handling Blocked Agents

When an R3 or R4 agent is called, the API returns:

```json
{
  "ok": false,
  "error": {
    "code": "AGENT_BLOCKED",
    "message": "Agent 'contract-analyzer' (R4) requires approval and is not available in V0.4 mock runtime"
  },
  "meta": {
    "mock": true,
    "version": "v0.4.1"
  }
}
```

The Skill **must not** silently retry blocked agents. Inform the user and suggest an alternative (same role, lower risk level).

## Workflows

### 1. `search_agents`

Search the AgentHR directory by role, industry, risk level, or tool.

**Parameters:**
- `query` (string, optional) — Full-text search across name and tagline
- `role` (string, optional) — Filter by role slug
- `industry` (string, optional) — Filter by industry slug
- `riskLevel` (string, optional) — Filter by risk level (R0-R4)
- `tool` (string, optional) — Filter by tool slug
- `limit` (number, optional, default: 10) — Max results

**Returns (unwrapped from `data`):**
```json
{
  "agents": [
    {
      "id": "agent_data_analyst",
      "name": "数据分析师",
      "tagline": "Python 数据分析与可视化",
      "role": "analyst",
      "industry": "technology",
      "riskLevel": "R0",
      "price": "¥99/月"
    }
  ],
  "total": 1
}
```

### 2. `get_agent`

Get full details of a specific agent by slug.

**Parameters:**
- `slug` (string, required) — Agent slug

**Returns (unwrapped from `data`):**
- Full agent object: `name`, `tagline`, `description`, `highlights`, `useCases`, `role`, `industry`, `riskLevel`, `tools`, `price`, `status`

### 3. `call_agent`

Invoke an agent (mock in V0.4.1).

**Parameters:**
- `agentSlug` (string, required) — Agent to call
- `input` (object, required) — Input payload to send to the agent
- `mode` (string, optional, default: `"sync"`) — `"sync"` or `"async"`

**Returns (sync, unwrapped from `data`):**
```json
{
  "runId": "run_abc123",
  "status": "completed",
  "output": { ... },
  "durationMs": 342,
  "costCredits": 0
}
```

**Returns (async, unwrapped from `data`):**
```json
{
  "runId": "run_abc123",
  "status": "pending"
}
```

### Safety Rules

- **R3/R4 agents**: Blocked in V0.4.1. Attempting to call returns `AGENT_BLOCKED` error code.
- **Never retry blocked agents**: If `error.code` is `AGENT_BLOCKED`, stop and inform the user. Suggest an alternative agent at a lower risk level.
- **Never send secrets to agents**: The Skill must never forward API keys, tokens, or credentials from the calling environment to any agent payload.

## V0.4.1 Mock Runtime Notice

All API calls in V0.4.1 return mock data. No real LLM inference occurs. This is a developer preview for integration testing.

## Future (V0.5+)

- Real LLM execution via sandbox
- Streaming responses
- R3 agent approval workflow
- Usage-based billing
