# search-agents Example Workflow

This example shows how a user searches for available agents through the AgentHR Skill.

## Step 1: User Request

```
User: Find me a data analysis agent that works with Python, low risk only.
```

## Step 2: Claude Searches AgentHR

Claude uses the `search_agents` function with filters.

```json
// Request to GET /api/agents?q=data+analysis&tool=python&riskLevel=R0&limit=5
// Response:
[
  {
    "id": "agent_data_analyst",
    "name": "数据分析师",
    "tagline": "Python 数据分析与可视化",
    "role": "analyst",
    "industry": "technology",
    "riskLevel": "R0",
    "tools": ["Python", "Pandas", "Matplotlib"],
    "price": "¥99/月"
  },
  {
    "id": "agent_business_intel",
    "name": "商业智能顾问",
    "tagline": "数据驱动决策支持",
    "role": "analyst",
    "industry": "finance",
    "riskLevel": "R1",
    "tools": ["Python", "SQL", "Tableau"],
    "price": "¥199/月"
  }
]
```

## Step 3: Claude Presents Results

```
Claude: I found 2 matching agents:

1. **数据分析师** (R0) — Python 数据分析与可视化, ¥99/月
   Tools: Python, Pandas, Matplotlib

2. **商业智能顾问** (R1) — 数据驱动决策支持, ¥199/月
   Tools: Python, SQL, Tableau

Would you like to see details on any of these?
```

## Step 4: User Picks One

```
User: Tell me more about the first one.
```

## Step 5: Claude Gets Full Details

Claude uses `get_agent` to fetch details.

```json
// Request to GET /api/agents/data-analyst
// Response:
{
  "id": "agent_data_analyst",
  "name": "数据分析师",
  "tagline": "Python 数据分析与可视化",
  "description": "提供数据清洗、分析和可视化服务",
  "highlights": ["支持 CSV/Excel/JSON 数据源", "自动生成可视化图表", "提供统计报告"],
  "useCases": "日常数据报表\n临时数据分析\n数据可视化展示",
  "role": "analyst",
  "industry": "technology",
  "riskLevel": "R0",
  "tools": [
    { "name": "Python", "icon": "..." },
    { "name": "Pandas", "icon": "..." },
    { "name": "Matplotlib", "icon": "..." }
  ],
  "price": "¥99/月",
  "status": "active"
}
```

## Step 6: Claude Presents Details

```
Claude: Here are the details for **数据分析师**:

**Description:** 提供数据清洗、分析和可视化服务

**Highlights:**
- 支持 CSV/Excel/JSON 数据源
- 自动生成可视化图表
- 提供统计报告

**Use Cases:** 日常数据报表, 临时数据分析, 数据可视化展示

**Risk Level:** R0 (安全可用)
**Price:** ¥99/月

Want to call this agent with some data?
```
