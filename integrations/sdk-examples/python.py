"""
AgentHR SDK — Python Examples (V0.4.1 Mock Runtime)

Base URL: http://127.0.0.1:3100
Auth: Bearer aghr_mock_demo_key

V0.4.1 all responses use the unified envelope:
  Success: {"ok": true, "data": {...}, "meta": {"mock": true, "version": "v0.4.1"}}
  Error:   {"ok": false, "error": {"code": "...", "message": "..."}, "meta": {...}}

Requires: pip install requests
"""

import requests
from dataclasses import dataclass, field
from typing import Any, Optional, TypeVar, Generic

BASE_URL = "http://127.0.0.1:3100"
API_KEY = "aghr_mock_demo_key"

HEADERS = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json",
}

# ---- Unified Envelope Types (V0.4.1) ----


@dataclass
class RuntimeApiMeta:
    mock: bool
    version: str


class AgentHrApiError(Exception):
    """Raised when the API returns ok: false."""

    def __init__(self, code: str, message: str) -> None:
        self.code = code
        self.message = message
        super().__init__(f"[{code}] {message}")


T = TypeVar("T")


@dataclass
class RuntimeApiResponse(Generic[T]):
    ok: bool
    data: Optional[T] = None
    error: Optional[dict[str, str]] = None
    meta: RuntimeApiMeta = field(default_factory=lambda: RuntimeApiMeta(mock=True, version="v0.4.1"))


def _unwrap(resp: requests.Response) -> Any:
    """Parse the unified envelope and return data or raise AgentHrApiError."""
    body: dict = resp.json()
    if not body.get("ok", False):
        err = body.get("error", {})
        raise AgentHrApiError(
            code=err.get("code", "UNKNOWN"),
            message=err.get("message", "Unknown error"),
        )
    return body["data"]


# ---- API Functions ----


def search_agents(
    query: Optional[str] = None,
    role: Optional[str] = None,
    industry: Optional[str] = None,
    risk_level: Optional[str] = None,
    tool: Optional[str] = None,
    limit: int = 10,
) -> dict[str, Any]:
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
    return _unwrap(resp)


def get_agent(slug: str) -> dict[str, Any]:
    """Get full details of a specific agent."""
    resp = requests.get(f"{BASE_URL}/api/agents/{slug}", headers=HEADERS)
    return _unwrap(resp)


def call_agent(
    agent_slug: str,
    input_data: dict[str, Any],
    mode: str = "sync",
) -> dict[str, Any]:
    """Invoke an agent. Blocked agents return AGENT_BLOCKED error code."""
    resp = requests.post(
        f"{BASE_URL}/api/agents/{agent_slug}/call",
        headers=HEADERS,
        json={"input": input_data, "mode": mode},
    )
    # _unwrap handles both success and error envelopes,
    # including AGENT_BLOCKED errors
    return _unwrap(resp)


def get_run_status(run_id: str) -> dict[str, Any]:
    """Poll run status for async calls."""
    resp = requests.get(f"{BASE_URL}/api/runs/{run_id}", headers=HEADERS)
    return _unwrap(resp)


def get_usage() -> dict[str, Any]:
    """Get account usage statistics."""
    resp = requests.get(f"{BASE_URL}/api/usage", headers=HEADERS)
    return _unwrap(resp)


# ---- Usage Examples ----

if __name__ == "__main__":
    # Search for data analysis agents
    search_result = search_agents(query="data analysis", risk_level="R0", limit=5)
    agents = search_result["agents"]
    print(f"Found {search_result['total']} agents")

    if agents:
        slug = agents[0]["id"]

        # Get full details of the first result
        detail = get_agent(slug)
        print(f"Agent: {detail['name']}")

        # Call the agent with sample input
        try:
            result = call_agent(slug, {"data": "sample input"})
            print(f"Run {result['runId']}: {result['status']}")
        except AgentHrApiError as e:
            if e.code == "AGENT_BLOCKED":
                print(f"Agent is blocked: {e.message}")
            else:
                raise

    # Check account usage
    usage = get_usage()
    print(f"Credits available: {usage['creditsAvailable']}")
