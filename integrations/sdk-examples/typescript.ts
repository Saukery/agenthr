/**
 * AgentHR SDK — TypeScript Examples (V0.4 Mock Runtime)
 *
 * Base URL: http://127.0.0.1:3100
 * Auth: Bearer aghr_mock_xxx
 */

const BASE_URL = 'http://127.0.0.1:3100';
const API_KEY = 'aghr_mock_xxx';

const headers = {
  Authorization: `Bearer ${API_KEY}`,
  'Content-Type': 'application/json',
};

// ---- Typed Interfaces ----

interface AgentSummary {
  id: string;
  name: string;
  tagline: string;
  role: string;
  industry: string;
  riskLevel: string;
  price: string;
}

interface AgentTool {
  name: string;
  icon?: string;
}

interface AgentDetail {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  useCases: string;
  role: string;
  industry: string;
  riskLevel: string;
  tools: AgentTool[];
  price: string;
  status: 'active' | 'coming_soon' | 'disabled';
}

interface AgentRunResult {
  runId: string;
  status: 'pending' | 'completed' | 'failed' | 'blocked';
  output?: Record<string, unknown>;
  durationMs?: number;
  costCredits?: number;
  error?: string;
}

interface UsageStats {
  totalRuns: number;
  creditsUsed: number;
  creditsAvailable: number;
  periodStart: string;
  periodEnd: string;
}

// ---- API Functions ----

async function searchAgents(params: {
  query?: string;
  role?: string;
  industry?: string;
  riskLevel?: string;
  tool?: string;
  limit?: number;
}): Promise<AgentSummary[]> {
  const url = new URL(`${BASE_URL}/api/agents`);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(key, String(value));
  }
  const res = await fetch(url.toString(), { headers });
  if (!res.ok) throw new Error(`searchAgents failed: ${res.status}`);
  return res.json();
}

async function getAgent(slug: string): Promise<AgentDetail> {
  const res = await fetch(`${BASE_URL}/api/agents/${slug}`, { headers });
  if (!res.ok) throw new Error(`getAgent failed: ${res.status}`);
  return res.json();
}

async function callAgent(
  agentSlug: string,
  input: Record<string, unknown>,
  mode: 'sync' | 'async' = 'sync',
): Promise<AgentRunResult> {
  const res = await fetch(`${BASE_URL}/api/agents/${agentSlug}/call`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ input, mode }),
  });
  if (res.status === 403) {
    const err = await res.json();
    throw new Error(`Agent blocked: ${err.reason}`);
  }
  if (!res.ok) throw new Error(`callAgent failed: ${res.status}`);
  return res.json();
}

async function getRunStatus(runId: string): Promise<AgentRunResult> {
  const res = await fetch(`${BASE_URL}/api/runs/${runId}`, { headers });
  if (!res.ok) throw new Error(`getRunStatus failed: ${res.status}`);
  return res.json();
}

async function getUsage(): Promise<UsageStats> {
  const res = await fetch(`${BASE_URL}/api/usage`, { headers });
  if (!res.ok) throw new Error(`getUsage failed: ${res.status}`);
  return res.json();
}

// ---- Usage Examples ----

async function main() {
  // Search for data analysis agents
  const agents = await searchAgents({
    query: 'data analysis',
    riskLevel: 'R0',
    limit: 5,
  });
  console.log(`Found ${agents.length} agents`);

  if (agents.length > 0) {
    // Get full details
    const detail = await getAgent(agents[0].id);
    console.log(`Agent: ${detail.name}`);

    // Call the agent
    const result = await callAgent(agents[0].id, { data: 'sample input' });
    console.log(`Run ${result.runId}: ${result.status}`);
  }

  // Check usage
  const usage = await getUsage();
  console.log(`Credits: ${usage.creditsAvailable} remaining`);
}

main().catch(console.error);
