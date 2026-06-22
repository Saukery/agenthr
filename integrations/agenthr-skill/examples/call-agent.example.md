# call-agent Example Workflow (V0.4.1)

This example shows how a user interacts with an AgentHR-enabled Claude Code session to discover and call an agent. All API responses use the **AgentHR V0.4.1 unified envelope**.

## Step 1: User Request

```
User: I need to summarize today's meeting notes. Is there an agent that can do that?
```

## Step 2: Claude Searches AgentHR

Claude uses the AgentHR Skill's `search_agents` function internally.

```json
// Request to GET /api/agents?q=summarize+meeting&limit=5
// Response (envelope applied):
{
  "ok": true,
  "data": {
    "agents": [
      {
        "id": "agent_meeting_minutes",
        "name": "会议纪要助手",
        "tagline": "自动生成会议摘要和待办事项",
        "role": "assistant",
        "industry": "general",
        "riskLevel": "R0",
        "price": "免费"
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

> Note: The Skill unwraps `data` before returning results to the calling code.

## Step 3: Claude Presents Options

```
Claude: I found "会议纪要助手" (Meeting Minutes Assistant), a free R0 agent that generates meeting summaries and action items. Want me to call it?
```

## Step 4: User Confirms

```
User: Yes, go ahead. Here are the notes:
- 10:00 standup: Alice working on auth, Bob on search
- 11:00 design review: approved new landing page
- 14:00 sprint planning: 8 stories committed
```

## Step 5: Claude Calls the Agent

Claude uses the `call_agent` function with the meeting notes as input.

```json
// POST /api/agents/meeting-minutes/call
// Request body:
{
  "input": {
    "notes": "- 10:00 standup: Alice working on auth, Bob on search\n- 11:00 design review: approved new landing page\n- 14:00 sprint planning: 8 stories committed"
  },
  "mode": "sync"
}

// Response (envelope):
{
  "ok": true,
  "data": {
    "runId": "run_abc123",
    "status": "completed",
    "output": {
      "summary": "Today focused on three key areas: auth implementation, search improvements, and sprint planning.",
      "actionItems": [
        "Alice: Complete auth module by Friday",
        "Bob: Finalize search API spec",
        "Team: Review sprint scope"
      ],
      "keyDecisions": [
        "New landing page design approved"
      ]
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

> Note: The Skill unwraps `data` before presenting results. The calling code sees only the inner `runId`, `status`, `output`, etc.

## Step 6: Claude Presents the Result

```
Claude: Done! Here's the summary from "会议纪要助手":

**Summary:** Today focused on three key areas: auth implementation, search improvements, and sprint planning.

**Action Items:**
1. Alice: Complete auth module by Friday
2. Bob: Finalize search API spec
3. Team: Review sprint scope

**Key Decisions:**
- New landing page design approved

_Run ID: run_abc123 | Duration: 342ms | V0.4.1 Mock Runtime_
```

## Error Handling Example

If Claude attempts to call a blocked agent (R3/R4), the response looks like this:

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

Claude must check `ok` before reading `data`. When `ok` is `false`, read `error.code` and `error.message` instead, inform the user, and suggest an alternative.
