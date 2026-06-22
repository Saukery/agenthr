# AgentHR API — cURL Examples

Base URL: `http://127.0.0.1:3100`
Auth: `Authorization: Bearer aghr_mock_xxx`

## Search Agents

```bash
# Search with text query
curl -s http://127.0.0.1:3100/api/agents?q=data+analysis \
  -H "Authorization: Bearer aghr_mock_xxx" | jq

# Filter by role and risk level
curl -s "http://127.0.0.1:3100/api/agents?role=analyst&riskLevel=R0&limit=5" \
  -H "Authorization: Bearer aghr_mock_xxx" | jq
```

## Get Agent Details

```bash
# Get agent by slug
curl -s http://127.0.0.1:3100/api/agents/data-analyst \
  -H "Authorization: Bearer aghr_mock_xxx" | jq
```

## Call Agent (Sync)

```bash
# Call an R0 agent synchronously
curl -s -X POST http://127.0.0.1:3100/api/agents/data-analyst/call \
  -H "Authorization: Bearer aghr_mock_xxx" \
  -H "Content-Type: application/json" \
  -d '{"input": {"data": "1,2,3,4,5"}, "mode": "sync"}' | jq
```

## Call Agent (Async)

```bash
# Call an R0 agent asynchronously
curl -s -X POST http://127.0.0.1:3100/api/agents/data-analyst/call \
  -H "Authorization: Bearer aghr_mock_xxx" \
  -H "Content-Type: application/json" \
  -d '{"input": {"data": "1,2,3,4,5"}, "mode": "async"}' | jq
```

## Get Run Status

```bash
# Poll run status (use runId from async response)
curl -s http://127.0.0.1:3100/api/runs/run_abc123 \
  -H "Authorization: Bearer aghr_mock_xxx" | jq
```

## Get Usage

```bash
# Check account usage and credits
curl -s http://127.0.0.1:3100/api/usage \
  -H "Authorization: Bearer aghr_mock_xxx" | jq
```

## Blocked R3/R4 Agent Call (Expected 403)

```bash
# Attempting to call an R3 agent returns 403
curl -s -o /dev/null -w "%{http_code}" -X POST http://127.0.0.1:3100/api/agents/contract-analyzer/call \
  -H "Authorization: Bearer aghr_mock_xxx" \
  -H "Content-Type: application/json" \
  -d '{"input": {"text": "test"}}'
# Expected: 403
```
