# AgentHR MCP Connector — Design Plan

> **Status:** V0.4.1 Mock — Design Phase
> **Target:** V0.5 Real Server

## Overview

The AgentHR MCP (Model Context Protocol) Connector lets AI hosts — Claude Code, Cursor, and other MCP-compatible clients — discover and invoke agents from AgentHR as if they were local tools. This document covers the design, security model, and integration plan.

## Architecture

```
AI Host (Claude Code, Cursor)
       |
       | MCP Protocol (tools/list, tools/call)
       |
AgentHR MCP Server (Node.js/Go)
       |
       | REST API (unified envelope)
       |
AgentHR Runtime API (backend)
```

## Response Envelope (V0.4.1)

All REST API responses use the **AgentHR V0.4.1 unified envelope**:

```json
// Success:
{ "ok": true, "data": {...}, "meta": { "mock": true, "version": "v0.4.1" } }

// Error:
{ "ok": false, "error": { "code": "...", "message": "..." }, "meta": { "mock": true, "version": "v0.4.1" } }
```

The MCP server must:
1. Parse the envelope on every response
2. Check `ok` before accessing `data`
3. On `ok: false`, convert the error to an appropriate MCP error response
4. Strip the envelope before returning the payload to the MCP client (the client sees only the inner `data` content)

See `docs/RUNTIME_API_V0_4.md` for the full error codes table.

## Tools (V0.4.1 Mock)

See `integrations/mcp-server-mock/tools.json` for full schemas.

| Tool | Description | Auth Required |
|------|-------------|---------------|
| `search_agents` | Search directory by query, role, industry, risk | Yes |
| `get_agent` | Get full agent details | Yes |
| `call_agent` | Invoke an agent (R0-R2 only; blocked agents return `AGENT_BLOCKED`) | Yes |
| `get_run_status` | Poll async run status | Yes |
| `get_usage` | Get account usage | Yes |

## Security Rules

### Authentication and Authorization

- All tools require a valid API key passed via the MCP server config
- API keys are scoped to the requesting developer account
- R3/R4 `call_agent` is blocked server-side regardless of key validity; returns `AGENT_BLOCKED` error code

### Data Isolation

- Each developer sees only their own runs, usage, and API keys
- Agent package metadata is read-only from the public directory
- No agent-to-agent data leakage: one agent output never feeds another agent input without explicit user routing

### Never-Do

- **Never pipe secrets through agents.** The MCP server must never forward the host API keys, tokens, or credentials to any agent input payload
- **Never allow R3/R4 calls in V0.4.1.** Enforcement is both server-side (API gateway) and client-side (MCP tool validation)
- **Never execute LLM inference in V0.4.1.** All responses are mock

## Claude Code Integration

Add to `~/.claude/settings.json`:

```json
{
  "mcpServers": {
    "agenthr": {
      "type": "url",
      "url": "http://127.0.0.1:3100/mcp",
      "env": {
        "AGENTHR_API_KEY": "aghr_mock_demo_key"
      }
    }
  }
}
```

## Cursor Integration

Add MCP server in Cursor Settings, MCP Servers section:

```json
{
  "name": "agenthr",
  "type": "url",
  "url": "http://127.0.0.1:3100/mcp",
  "env": {
    "AGENTHR_API_KEY": "aghr_mock_demo_key"
  }
}
```

## OpenClaw Integration

In OpenClaw, the AgentHR MCP server can be added as a subagent type or dispatch target:

1. Register the MCP server in the OpenClaw runtime config
2. Route agent-related user queries to the AgentHR MCP toolset
3. Log all agent runs in the OpenClaw audit trail

## V0.5 Real Server Plan

| Component | Implementation |
|-----------|---------------|
| Transport | HTTP + Server-Sent Events (SSE) for streaming |
| Tools | Same 5 tools, plus `list_agent_templates` for template introspection |
| LLM Execution | Sandboxed via container (Firecracker / gVisor) |
| R3 Approval | Admin approval step before first call, per-agent workflow |
| Rate Limiting | 100 req/min for Free, 1000 req/min for Pro |
| Monitoring | Prometheus metrics, structured logging |
| Deployment | Docker container on Fly.io or Railway |

## File Structure

```
integrations/
  mcp-server-mock/
    tools.json         # Tool definitions (V0.4.1)
    README.md          # Setup guide
  mcp-server/          # V0.5 real server (future)
    src/
    package.json
    Dockerfile
```

## Open Questions

1. Should the MCP server support `tools/list` filtering by risk level?
2. Should sync mode be replaced with always-async plus webhook callback?
3. Should R3 agents be visible but greyed out in MCP tool listings?
