# AgentHR API — cURL Examples (V0.4.1)

Base URL: `http://127.0.0.1:3100`
Auth: `Authorization: Bearer aghr_mock_demo_key`

All API responses use the **AgentHR V0.4.1 unified envelope**:

```json
// Success:
{ "ok": true, "data": {...}, "meta": { "mock": true, "version": "v0.4.1" } }

// Error:
{ "ok": false, "error": { "code": "...", "message": "..." }, "meta": { "mock": true, "version": "v0.4.1" } }
```

Always check `ok` before reading `data`.

---

## Search Agents

```bash
# Search with text query
curl -s http://127.0.0.1:3100/api/agents?q=data+analysis \
  -H "Authorization: Bearer aghr_mock_demo_key" | jq

# Filter by role and risk level
curl -s "http://127.0.0.1:3100/api/agents?role=analyst&riskLevel=R0&limit=5" \
  -H "Authorization: Bearer aghr_mock_demo_key" | jq
```

**Example response (success):**

```json
{
  "ok": true,
  "data": {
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
  },
  "meta": {
    "mock": true,
    "version": "v0.4.1"
  }
}
```

---

## Get Agent Details

```bash
curl -s http://127.0.0.1:3100/api/agents/data-analyst \
  -H "Authorization: Bearer aghr_mock_demo_key" | jq
```

**Example response (success):**

```json
{
  "ok": true,
  "data": {
    "id": "agent_data_analyst",
    "name": "数据分析师",
    "tagline": "Python 数据分析与可视化",
    "description": "提供数据清洗、分析和可视化服务",
    "highlights": ["支持 CSV/Excel/JSON 数据源"],
    "role": "analyst",
    "industry": "technology",
    "riskLevel": "R0",
    "price": "¥99/月",
    "status": "active"
  },
  "meta": {
    "mock": true,
    "version": "v0.4.1"
  }
}
```

**Example response (not found):**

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

---

## Call Agent (Sync)

```bash
# Call an R0 agent synchronously
curl -s -X POST http://127.0.0.1:3100/api/agents/data-analyst/call \
  -H "Authorization: Bearer aghr_mock_demo_key" \
  -H "Content-Type: application/json" \
  -d '{"input": {"data": "1,2,3,4,5"}, "mode": "sync"}' | jq
```

**Example response (success):**

```json
{
  "ok": true,
  "data": {
    "runId": "run_abc123",
    "status": "completed",
    "output": {
      "summary": "Processed 5 data points",
      "mean": 3.0
    },
    "durationMs": 342,
    "costCredits": 0
  },
  "meta": {
    "mock": true,
    "version": "v0.4.1"
  }
}
```

---

## Call Agent (Async)

```bash
curl -s -X POST http://127.0.0.1:3100/api/agents/data-analyst/call \
  -H "Authorization: Bearer aghr_mock_demo_key" \
  -H "Content-Type: application/json" \
  -d '{"input": {"data": "1,2,3,4,5"}, "mode": "async"}' | jq
```

**Example response (accepted):**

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

---

## Get Run Status

```bash
curl -s http://127.0.0.1:3100/api/runs/run_abc123 \
  -H "Authorization: Bearer aghr_mock_demo_key" | jq
```

**Example response (completed):**

```json
{
  "ok": true,
  "data": {
    "runId": "run_abc123",
    "status": "completed",
    "output": {
      "summary": "Processed 5 data points",
      "mean": 3.0
    },
    "durationMs": 410,
    "costCredits": 1
  },
  "meta": {
    "mock": true,
    "version": "v0.4.1"
  }
}
```

**Example response (not found):**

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

---

## Get Usage

```bash
curl -s http://127.0.0.1:3100/api/usage \
  -H "Authorization: Bearer aghr_mock_demo_key" | jq
```

**Example response:**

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

---

## Blocked Agent Call (Expected Error)

```bash
# Attempting to call a blocked agent returns an error envelope with AGENT_BLOCKED code
curl -s -X POST http://127.0.0.1:3100/api/agents/contract-analyzer/call \
  -H "Authorization: Bearer aghr_mock_demo_key" \
  -H "Content-Type: application/json" \
  -d '{"input": {"text": "test"}}' | jq
```

**Example response:**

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

Note: The HTTP status code for blocked agents is `403`, but in V0.4.1 all errors use the unified envelope format with `"ok": false`. Always check the `ok` field, not just the status code.
