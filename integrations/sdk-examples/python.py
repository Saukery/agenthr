"""
AgentHR SDK — Python Examples (V0.4 Mock Runtime)

Base URL: http://127.0.0.1:3100
Auth: Bearer aghr_mock_xxx

Requires: pip install requests
"""

import requests
from typing import Any, Optional

BASE_URL = "http://127.0.0.1:3100"
API_KEY = "aghr_mock_xxx"

HEADERS = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json",
}


def search_agents(
    query: Optional[str] = None,
    role: Optional[str] = None,
    industry: Optional[str] = None,
    risk_level: Optional[str] = None,
    tool: Optional[str] = None,
    limit: int = 10,
) -> list[dict[str, Any]]:
    """Search the AgentHR directory."""
    params = {}
    if query:
        params["q"] = query
    if role:
        params["role"] = role
    if industry:
        params["industry"] = industry
    if risk_level:
        params["riskLevel"] = risk_level
    if tool:
        params["tool"] = tool
    params["limit"] = limit

    resp = requests.get(f"{BASE_URL}/api/agents", headers=HEADERS, params=params)
    resp.raise_for_status()
    return resp.json()


def get_agent(slug: str) -> dict[str, Any]:
    """Get full details of a specific agent."""
    resp = requests.get(f"{BASE_URL}/api/agents/{slug}", headers=HEADERS)
    resp.raise_for_status()
    return resp.json()


def call_agent(
    agent_slug: str,
    input_data: dict[str, Any],
    mode: str = "sync",
) -> dict[str, Any]:
    """Invoke an agent. R3/R4 agents return 403."""
    resp = requests.post(
        f"{BASE_URL}/api/agents/{agent_slug}/call",
        headers=HEADERS,
        json={"input": input_data, "mode": mode},
    )
    if resp.status_code == 403:
        err = resp.json()
        raise PermissionError(f"Agent blocked: {err.get('reason', 'Unknown')}")
    resp.raise_for_status()
    return resp.json()


def get_run_status(run_id: str) -> dict[str, Any]:
    """Poll run status for async calls."""
    resp = requests.get(f"{BASE_URL}/api/runs/{run_id}", headers=HEADERS)
    resp.raise_for_status()
    return resp.json()


def get_usage() -> dict[str, Any]:
    """Get account usage statistics."""
    resp = requests.get(f"{BASE_URL}/api/usage", headers=HEADERS)
    resp.raise_for_status()
    return resp.json()


# ---- Usage Examples ----

if __name__ == "__main__":
    # Search for data analysis agents
    agents = search_agents(query="data analysis", risk_level="R0", limit=5)
    print(f"Found {len(agents)} agents")

    if agents:
        # Get full details of the first result
        detail = get_agent(agents[0]["id"])
        print(f"Agent: {detail['name']}")

        # Call the agent with sample input
        result = call_agent(agents[0]["id"], {"data": "sample input"})
        print(f"Run {result['runId']}: {result['status']}")

    # Check account usage
    usage = get_usage()
    print(f"Credits available: {usage['creditsAvailable']}")
