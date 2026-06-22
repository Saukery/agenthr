# AgentHR Runtime API — V0.4 (Mock)

> **Status:** Mock / Developer Preview
> **Base URL:** `http://127.0.0.1:3100/api`
> **Auth:** Bearer token in `Authorization` header

## Overview

The AgentHR Runtime API lets developers and AI agents discover, inspect, and invoke AI agents programmatically. In V0.4, all endpoints return mock or DB-derived data. No real LLM inference, file execution, or agent-side effects occur.

## Authentication

All requests require an `Authorization: Bearer <api_key>` header. In V0.4, use the mock key:

```
Authorization: Bearer aghr_mock_xxx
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
}
```

### `GET /api/agents/:slug`

Get full details for a specific agent.

**Response (200):**
```json
{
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
}
```

**Response (404):** Agent not found.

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
  "runId": "run_abc123",
  "status": "completed",
  "output": { "summary": "...", "actionItems": [...] },
  "durationMs": 342,
  "costCredits": 0
}
```

**Response (202, async):**
```json
{
  "runId": "run_abc123",
  "status": "pending"
}
```

**Response (403, blocked):**
```json
{
  "error": "agent_blocked",
  "reason": "R3 agents require approval and are not available in V0.4 mock runtime.",
  "agentSlug": "contract-analyzer",
  "riskLevel": "R3"
}
```

### `GET /api/runs/:runId`

Poll the status of an async agent run.

**Response (200, pending):**
```json
{
  "runId": "run_abc123",
  "status": "pending"
}
```

**Response (200, completed):**
```json
{
  "runId": "run_abc123",
  "status": "completed",
  "output": { "summary": "..." },
  "durationMs": 410,
  "costCredits": 1
}
```

### `GET /api/usage`

Get account usage statistics.

**Response (200):**
```json
{
  "totalRuns": 42,
  "creditsUsed": 128,
  "creditsAvailable": 872,
  "periodStart": "2025-06-01T00:00:00Z",
  "periodEnd": "2025-07-01T00:00:00Z"
}
```

## Cost Model (V0.4 Mock)

| Tier | Price | Credits/mo | Cost per call |
|------|-------|------------|---------------|
| Free | ¥0 | 100 | 1 credit |
| Pro | ¥99/mo | 1,000 | 1 credit |
| Enterprise | Custom | Custom | Custom |

In V0.4 mock, all calls cost 0 credits. Cost tracking is for UI preview only.

## Safety: R3/R4 Blocking

| Risk Level | V0.4 Behavior |
|------------|---------------|
| R0 (Safe) | Full access: search, inspect, call |
| R1 (Low) | Full access: search, inspect, call |
| R2 (Medium) | Full access: search, inspect, call |
| R3 (High) | Search and inspect allowed. **Call blocked** — returns 403 |
| R4 (Critical) | Search and inspect allowed. **Call blocked** — returns 403 |

R3/R4 agents cannot be invoked in V0.4. This is enforced server-side.

## Mock Notice

All API responses in V0.4 are mock. No real LLM inference, file I/O, network calls, or agent-side effects occur. This is a developer preview for:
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
