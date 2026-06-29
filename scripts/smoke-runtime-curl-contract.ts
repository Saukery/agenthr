#!/usr/bin/env tsx
/**
 * V0.31B Demo Runtime Key — curl contract test
 * Usage: pnpm smoke:runtime-curl-contract [baseUrl]
 *
 * Validates:
 *   1. POST with Bearer aghr_mock_demo_key → 200 + runId/status/result
 *   2. POST without Authorization → 401
 *   3. POST with bad key → 401
 */

const BASE = process.env.AGENTHR_BASE_URL || 'http://127.0.0.1:3100';
const DEMO_KEY = 'aghr_mock_demo_key';
const AUTH = `Bearer ${DEMO_KEY}`;
const BAD_AUTH = 'Bearer aghr_mock_bad_key_00000000';

interface ApiEnvelope {
  ok: boolean;
  data?: {
    runId?: string;
    status?: string;
    agentSlug?: string;
    outputPreview?: string;
    costCents?: number;
    latencyMs?: number;
  };
  error?: { code: string; message: string };
  meta: { mock: boolean; version: string };
}

let passed = 0;
let failed = 0;
const failures: string[] = [];

async function test(name: string, fn: () => Promise<boolean>) {
  try {
    const ok = await fn();
    if (ok) { passed++; console.log(`  ✅ ${name}`); }
    else { failed++; failures.push(name); console.log(`  ❌ ${name}`); }
  } catch (e: any) {
    failed++; failures.push(name);
    console.log(`  ❌ ${name} — ${e.message || e}`);
  }
}

async function fetchJson(path: string, opts?: RequestInit): Promise<ApiEnvelope> {
  const res = await fetch(`${BASE}${path}`, opts);
  return res.json();
}

async function fetchStatus(path: string, opts?: RequestInit): Promise<number> {
  const res = await fetch(`${BASE}${path}`, opts);
  return res.status;
}

async function main() {
  console.log(`\n🔑 V0.31B Demo Runtime Key — curl contract`);
  console.log(`   Base: ${BASE}`);
  console.log(`   Demo Key: ${DEMO_KEY}\n`);

  // ── 1. Demo key returns 200 + runId/status/result ──
  await test('POST /agents/senior-code-reviewer/runs (demo key → 200)', async () => {
    const r = await fetchJson('/api/v1/agents/senior-code-reviewer/runs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: AUTH },
      body: JSON.stringify({ input: 'Review auth.ts for security issues' }),
    });
    return (
      r.ok === true &&
      typeof r.data?.runId === 'string' &&
      r.data.runId.startsWith('run_mock_') &&
      r.data?.status === 'SUCCEEDED' &&
      typeof r.data?.outputPreview === 'string' &&
      typeof r.data?.costCents === 'number' &&
      typeof r.data?.latencyMs === 'number' &&
      r.meta?.mock === true
    );
  });

  // ── 2. No Authorization → 401 ──
  await test('POST /agents/senior-code-reviewer/runs (no auth → 401)', async () => {
    const status = await fetchStatus('/api/v1/agents/senior-code-reviewer/runs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ input: 'Review auth.ts' }),
    });
    return status === 401;
  });

  // ── 3. Bad key → 401 ──
  await test('POST /agents/senior-code-reviewer/runs (bad key → 401)', async () => {
    const status = await fetchStatus('/api/v1/agents/senior-code-reviewer/runs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: BAD_AUTH },
      body: JSON.stringify({ input: 'Review auth.ts' }),
    });
    return status === 401;
  });

  // ── 4. Demo key with empty input → 400 ──
  await test('POST /agents/senior-code-reviewer/runs (demo key, empty input → 400)', async () => {
    const r = await fetchJson('/api/v1/agents/senior-code-reviewer/runs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: AUTH },
      body: JSON.stringify({ input: '' }),
    });
    return r.ok === false && r.error?.code === 'INVALID_INPUT';
  });

  // ── 5. R4 agent blocked even with demo key → 403 ──
  await test('POST /agents/patient-triage-assist/runs (demo key, R4 → 403)', async () => {
    const status = await fetchStatus('/api/v1/agents/patient-triage-assist/runs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: AUTH },
      body: JSON.stringify({ input: 'Triage symptoms' }),
    });
    return status === 403;
  });

  console.log(`\n  ─────────────────────────`);
  console.log(`  Passed: ${passed}  Failed: ${failed}`);
  if (failures.length) { console.log(`  Failures: ${failures.join(', ')}`); }
  console.log(`  ─────────────────────────\n`);
  process.exit(failed > 0 ? 1 : 0);
}

main();
