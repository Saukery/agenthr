# AgentHR Runtime API — V0.4.1 (Mock)

> **Status:** Mock / Developer Preview
> **Base URL:** `http://127.0.0.1:3100/api`
> **Auth:** Bearer token in `Authorization` header
> **Version:** `v0.4.1`

## Overview

The AgentHR Runtime API lets developers and AI agents discover, inspect, and invoke AI agents programmatically. In V0.4.1, all endpoints return mock data. No real LLM inference, file execution, or agent-side effects occur.

## Response Envelope

All API responses use the **unified envelope** format:

```json
// Success:
{
  "ok": true,
  "data": { ... },
  "meta": { "mock": true, "version": "v0.4.1" }
}

// Error:
{
  "ok": false,
  "error": { "code": "ERROR_CODE", "message": "Human-readable description" },
  "meta": { "mock": true, "version": "v0.4.1" }
}
```

### Fields

| Field | Type | Always Present | Description |
|-------|------|---------------|-------------|
| `ok` | boolean | Yes | `true` on success, `false` on error |
| `data` | object/array | When `ok` is `true` | The actual response payload |
| `error` | object | When `ok` is `false` | Error details (code + message) |
| `meta` | object | Yes | Metadata: `mock` indicates mock data, `version` is the API version |

### Error Codes

| HTTP Status | Code | Meaning |
|-------------|------|---------|
| 401 | `UNAUTHORIZED` | Missing or invalid API key |
| 404 | `AGENT_NOT_FOUND` | The requested agent slug does not exist |
| 403 | `AGENT_BLOCKED` | Agent call blocked by risk policy (R3/R4) |
| 400 | `INVALID_INPUT` | Malformed request body or missing required fields |
| 402 | `INSUFFICIENT_CREDITS` | Account does not have enough credits |
| 404 | `RUN_NOT_FOUND` | The requested run ID does not exist |
| 501 | `RUNTIME_MOCK_ONLY` | Operation only supported in real runtime (V0.5+) |
| 405 | `METHOD_NOT_ALLOWED` | HTTP method not supported for this endpoint |

### Developer Guidance

1. **Always check `ok` first.** If `ok` is `false`, read `error.code` and `error.message` — do not attempt to read `data`.
2. **Do not rely solely on HTTP status codes.** While 2xx implies `ok: true` and 4xx/5xx implies `ok: false`, always parse the envelope for correctness.
3. **Extract `data` after confirming `ok: true`.** The envelope wraps the actual payload.

## Authentication

All requests require an `Authorization: Bearer <api_key>` header. In V0.4.1, use the demo key:

```
Authorization: Bearer aghr_mock_demo_key
```

API keys are managed at `/developers/api-keys`.

## Endpoints

### `GET /api/agents`

Search and list agents.

**Query Parameters:**
| Param | Type | Required | Description |
|-------|------|----------|-------------|
| `q` | string | No | Full-text search across name and tagline |
| `role` | string | No | Filter by role slug |
| `industry` | string | No | Filter by industry slug |
| `riskLevel` | string | No | Filter by risk level (R0-R4) |
| `tool` | string | No | Filter by tool slug |
| `limit` | number | No | Max results (default: 20) |
| `offset` | number | No | Pagination offset (default: 0) |

**Response (200):**
```json
{
  "ok": true,
  "data": {
    "agents": [
      {
        "id": "agent_data_analyst",
        "slug": "data-analyst",
        "name": "数据分析师",
        "tagline": "Python 数据分析与可视化",
        "role": { "slug": "analyst", "nameZh": "分析师" },
        "industry": { "slug": "technology", "nameZh": "科技" },
        "riskLevel": { "code": "R0", "nameZh": "安全", "color": "#22c55e" },
        "price": "¥99/月",
        "status": "active"
      }
    ],
    "total": 42
  },
  "meta": {
    "mock": true,
    "version": "v0.4.1"
  }
}
```

**Example curl:**
```bash
curl -s http://127.0.0.1:3100/api/agents?q=data+analysis&limit=5 \
  -H "Authorization: Bearer aghr_mock_demo_key" | jq
```

### `GET /api/agents/:slug`

Get full details for a specific agent.

**Response (200):**
```json
{
  "ok": true,
  "data": {
    "id": "agent_data_analyst",
    "slug": "data-analyst",
    "name": "数据分析师",
    "tagline": "Python 数据分析与可视化",
    "description": "提供数据清洗、分析和可视化服务",
    "highlights": ["支持 CSV/Excel/JSON 数据源", "自动生成可视化图表"],
    "useCases": "日常数据报表\n临时数据分析",
    "role": { "slug": "analyst", "nameZh": "分析师" },
    "industry": { "slug": "technology", "nameZh": "科技" },
    "riskLevel": { "code": "R0", "nameZh": "安全", "color": "#22c55e" },
    "tools": [
      { "slug": "python", "nameZh": "Python" },
      { "slug": "pandas", "nameZh": "Pandas" }
    ],
    "price": "¥99/月",
    "status": "active",
    "createdAt": "2025-01-15T00:00:00Z",
    "updatedAt": "2025-06-01T00:00:00Z"
  },
  "meta": {
    "mock": true,
    "version": "v0.4.1"
  }
}
```

**Response (404):**
```json
{
  "ok": false,
  "error": {
    "code": "AGENT_NOT_FOUND",
    "message": "Agent 'non-existent' not found"
  },
  "meta": {
    "mock": true,
    "version": "v0.4.1"
  }
}
```

**Example curl:**
```bash
curl -s http://127.0.0.1:3100/api/agents/data-analyst \
  -H "Authorization: Bearer aghr_mock_demo_key" | jq
```

### `POST /api/agents/:slug/call`

Invoke an agent.

**Request Body:**
```json
{
  "input": { "data": "..." },
  "mode": "sync"
}
```

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `input` | object | — | Input payload for the agent |
| `mode` | string | `"sync"` | `"sync"` returns result inline; `"async"` returns a run ID |

**Response (200, sync):**
```json
{
  "ok": true,
  "data": {
    "runId": "run_abc123",
    "status": "completed",
    "output": { "summary": "...", "actionItems": [...] },
    "durationMs": 342,
    "costCredits": 0
  },
  "meta": {
    "mock": true,
    "version": "v0.4.1"
  }
}
```

**Response (202, async):**
```json
{
  "ok": true,
  "data": {
    "runId": "run_abc123",
    "status": "pending"
  },
  "meta": {
    "mock": true,
    "version": "v0.4.1"
  }
}
```

**Response (403, blocked):**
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

**Example curl:**
```bash
curl -s -X POST http://127.0.0.1:3100/api/agents/data-analyst/call \
  -H "Authorization: Bearer aghr_mock_demo_key" \
  -H "Content-Type: application/json" \
  -d '{"input": {"data": "1,2,3,4,5"}, "mode": "sync"}' | jq
```

### `GET /api/runs/:runId`

Poll the status of an async agent run.

**Response (200, pending):**
```json
{
  "ok": true,
  "data": {
    "runId": "run_abc123",
    "status": "pending"
  },
  "meta": {
    "mock": true,
    "version": "v0.4.1"
  }
}
```

**Response (200, completed):**
```json
{
  "ok": true,
  "data": {
    "runId": "run_abc123",
    "status": "completed",
    "output": { "summary": "..." },
    "durationMs": 410,
    "costCredits": 1
  },
  "meta": {
    "mock": true,
    "version": "v0.4.1"
  }
}
```

**Response (404):**
```json
{
  "ok": false,
  "error": {
    "code": "RUN_NOT_FOUND",
    "message": "Run 'run_bogus' not found"
  },
  "meta": {
    "mock": true,
    "version": "v0.4.1"
  }
}
```

**Example curl:**
```bash
curl -s http://127.0.0.1:3100/api/runs/run_abc123 \
  -H "Authorization: Bearer aghr_mock_demo_key" | jq
```

### `GET /api/usage`

Get account usage statistics.

**Response (200):**
```json
{
  "ok": true,
  "data": {
    "totalRuns": 42,
    "creditsUsed": 128,
    "creditsAvailable": 872,
    "periodStart": "2025-06-01T00:00:00Z",
    "periodEnd": "2025-07-01T00:00:00Z"
  },
  "meta": {
    "mock": true,
    "version": "v0.4.1"
  }
}
```

**Example curl:**
```bash
curl -s http://127.0.0.1:3100/api/usage \
  -H "Authorization: Bearer aghr_mock_demo_key" | jq
```

## Error Responses (All Endpoints)

When an error occurs, the response body always follows the same envelope regardless of the endpoint:

```json
{
  "ok": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable description of the problem"
  },
  "meta": {
    "mock": true,
    "version": "v0.4.1"
  }
}
```

### Common Error Scenarios

| Scenario | HTTP Status | Error Code |
|----------|-------------|------------|
| Missing or bad API key | 401 | `UNAUTHORIZED` |
| Agent slug doesn't exist | 404 | `AGENT_NOT_FOUND` |
| Calling an R3/R4 agent | 403 | `AGENT_BLOCKED` |
| Missing required fields in request body | 400 | `INVALID_INPUT` |
| Not enough credits | 402 | `INSUFFICIENT_CREDITS` |
| Run ID not found | 404 | `RUN_NOT_FOUND` |
| Operation not available in mock | 501 | `RUNTIME_MOCK_ONLY` |
| Wrong HTTP method | 405 | `METHOD_NOT_ALLOWED` |

## Cost Model (V0.4.1 Mock)

| Tier | Price | Credits/mo | Cost per call |
|------|-------|------------|---------------|
| Free | ¥0 | 100 | 1 credit |
| Pro | ¥99/mo | 1,000 | 1 credit |
| Enterprise | Custom | Custom | Custom |

In V0.4.1 mock, all calls cost 0 credits. Cost tracking is for UI preview only.

## Safety: R3/R4 Blocking

| Risk Level | V0.4.1 Behavior |
|------------|-----------------|
| R0 (Safe) | Full access: search, inspect, call |
| R1 (Low) | Full access: search, inspect, call |
| R2 (Medium) | Full access: search, inspect, call |
| R3 (High) | Search and inspect allowed. **Call blocked** — returns `AGENT_BLOCKED` |
| R4 (Critical) | Search and inspect allowed. **Call blocked** — returns `AGENT_BLOCKED` |

R3/R4 agents cannot be invoked in V0.4.1. This is enforced server-side and reported via the `AGENT_BLOCKED` error code in the unified envelope.

## Mock Notice

All API responses in V0.4.1 are mock. The `meta.mock` field is always `true`. No real LLM inference, file I/O, network calls, or agent-side effects occur. This is a developer preview for:
- Integration testing
- SDK/client library development
- MCP connector prototyping
- API documentation validation

## Future Plan (V0.5+)

| Feature | Expected |
|---------|----------|
| Real LLM execution (sandboxed) | V0.5 |
| Streaming responses (SSE) | V0.5 |
| R3 approval workflow | V0.5 |
| Webhook callbacks for async runs | V0.5 |
| Usage-based billing (real) | V1.0 |
| Multi-model agent execution | V1.0 |
| Audit log export | V1.0 |
