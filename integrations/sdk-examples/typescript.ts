/**
 * AgentHR SDK — TypeScript Examples (V0.4.1 Mock Runtime)
 *
 * Base URL: http://127.0.0.1:3100
 * Auth: Bearer aghr_mock_demo_key
 *
 * V0.4.1 all responses use the unified envelope:
 *   Success: { ok: true, data: T, meta: { mock: true, version: "v0.4.1" } }
 *   Error:   { ok: false, error: { code: string, message: string }, meta: { ... } }
 */

const BASE_URL = 'http://127.0.0.1:3100';
const API_KEY = 'aghr_mock_demo_key';

const headers = {
  Authorization: `Bearer ${API_KEY}`,
  'Content-Type': 'application/json',
};

// ---- Unified Envelope Types (V0.4.1) ----

interface RuntimeApiMeta {
  mock: boolean;
  version: string;
}

interface RuntimeApiError {
  code: string;
  message: string;
}

interface RuntimeApiSuccess<T> {
  ok: true;
  data: T;
  meta: RuntimeApiMeta;
}

interface RuntimeApiFailure {
  ok: false;
  error: RuntimeApiError;
  meta: RuntimeApiMeta;
}

type RuntimeApiResponse<T> = RuntimeApiSuccess<T> | RuntimeApiFailure;

// ---- Domain Types ----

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
}

interface AgentSearchResult {
  agents: AgentSummary[];
  total: number;
}

interface UsageStats {
  totalRuns: number;
  creditsUsed: number;
  creditsAvailable: number;
  periodStart: string;
  periodEnd: string;
}

// ---- Error class for API errors ----

class AgentHrApiError extends Error {
  code: string;

  constructor(code: string, message: string) {
    super(`[${code}] ${message}`);
    this.name = 'AgentHrApiError';
    this.code = code;
  }
}

// ---- Helper: unwrap the envelope ----

async function unwrap<T>(res: Response): Promise<T> {
  const body: RuntimeApiResponse<T> = await res.json();
  if (!body.ok) {
    throw new AgentHrApiError(body.error.code, body.error.message);
  }
  return body.data;
}

// ---- API Functions ----

async function searchAgents(params: {
  query?: string;
  role?: string;
  industry?: string;
  riskLevel?: string;
  tool?: string;
  limit?: number;
}): Promise<AgentSearchResult> {
  const url = new URL(`${BASE_URL}/api/agents`);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(key, String(value));
  }
  const res = await fetch(url.toString(), { headers });
  return unwrap<AgentSearchResult>(res);
}

async function getAgent(slug: string): Promise<AgentDetail> {
  const res = await fetch(`${BASE_URL}/api/agents/${slug}`, { headers });
  return unwrap<AgentDetail>(res);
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
  // Unwrap handles both success and error envelopes,
  // including blocked (AGENT_BLOCKED) errors
  return unwrap<AgentRunResult>(res);
}

async function getRunStatus(runId: string): Promise<AgentRunResult> {
  const res = await fetch(`${BASE_URL}/api/runs/${runId}`, { headers });
  return unwrap<AgentRunResult>(res);
}

async function getUsage(): Promise<UsageStats> {
  const res = await fetch(`${BASE_URL}/api/usage`, { headers });
  return unwrap<UsageStats>(res);
}

// ---- Usage Examples ----

async function main() {
  // Search for data analysis agents
  const searchResult = await searchAgents({
    query: 'data analysis',
    riskLevel: 'R0',
    limit: 5,
  });
  console.log(`Found ${searchResult.total} agents`);

  if (searchResult.agents.length > 0) {
    const agentSlug = searchResult.agents[0].id;

    // Get full details
    const detail = await getAgent(agentSlug);
    console.log(`Agent: ${detail.name}`);

    // Call the agent
    try {
      const result = await callAgent(agentSlug, { data: 'sample input' });
      console.log(`Run ${result.runId}: ${result.status}`);
    } catch (err) {
      if (err instanceof AgentHrApiError && err.code === 'AGENT_BLOCKED') {
        console.log('Agent is blocked:', err.message);
      } else {
        throw err;
      }
    }
  }

  // Check usage
  const usage = await getUsage();
  console.log(`Credits: ${usage.creditsAvailable} remaining`);
}

main().catch(console.error);
