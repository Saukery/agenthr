#!/usr/bin/env tsx
/**
 * AgentHR Runtime API Smoke Test
 * Usage: pnpm smoke:runtime [baseUrl]
 */

const BASE = process.env.AGENTHR_BASE_URL || 'http://127.0.0.1:3100';
const AUTH = 'Bearer aghr_mock_demo_key';

interface ApiEnvelope { ok: boolean; data?: unknown; error?: { code: string; message: string }; meta: { mock: boolean; version: string }; }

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

async function main() {
  console.log(`\n🚀 AgentHR Runtime API Smoke Test`);
  console.log(`   Base: ${BASE}\n`);

  await test('GET /api/v1/agents/search', async () => {
    const r = await fetchJson('/api/v1/agents/search');
    return r.ok === true && r.meta?.mock === true && Array.isArray((r.data as any)?.agents);
  });

  await test('GET /api/v1/agents/senior-code-reviewer', async () => {
    const r = await fetchJson('/api/v1/agents/senior-code-reviewer');
    return r.ok === true && (r.data as any)?.slug === 'senior-code-reviewer' && (r.data as any)?.callable === true;
  });

  await test('POST /api/v1/agents/senior-code-reviewer/runs (valid)', async () => {
    const r = await fetchJson('/api/v1/agents/senior-code-reviewer/runs', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: AUTH },
      body: JSON.stringify({ input: 'Review auth.ts for security' }),
    });
    return r.ok === true && (r.data as any)?.status === 'SUCCEEDED';
  });

  await test('POST /api/v1/agents/senior-code-reviewer/runs (no auth → 401)', async () => {
    const r = await fetchJson('/api/v1/agents/senior-code-reviewer/runs', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ input: 'Review auth.ts' }),
    });
    return r.ok === false && r.error?.code === 'UNAUTHORIZED';
  });

  await test('POST /api/v1/agents/patient-triage-assist/runs (R4 blocked)', async () => {
    const r = await fetchJson('/api/v1/agents/patient-triage-assist/runs', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: AUTH },
      body: JSON.stringify({ input: 'Triage symptoms' }),
    });
    return r.ok === false && r.error?.code === 'AGENT_BLOCKED';
  });

  await test('POST /api/v1/agents/senior-code-reviewer/runs (empty input → 400)', async () => {
    const r = await fetchJson('/api/v1/agents/senior-code-reviewer/runs', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: AUTH },
      body: JSON.stringify({ input: '' }),
    });
    return r.ok === false && r.error?.code === 'INVALID_INPUT';
  });

  await test('GET /api/v1/usage (no auth → 401)', async () => {
    const r = await fetchJson('/api/v1/usage');
    return r.ok === false && r.error?.code === 'UNAUTHORIZED';
  });

  await test('GET /api/v1/usage (with auth)', async () => {
    const r = await fetchJson('/api/v1/usage', { headers: { Authorization: AUTH } });
    return r.ok === true && typeof (r.data as any)?.balanceCents === 'number';
  });

  await test('GET /api/v1/runs/run_mock_test', async () => {
    const r = await fetchJson('/api/v1/runs/run_mock_test');
    return r.ok === true && typeof (r.data as any)?.status === 'string';
  });

  console.log(`\n  ─────────────────────────`);
  console.log(`  Passed: ${passed}  Failed: ${failed}`);
  if (failures.length) { console.log(`  Failures: ${failures.join(', ')}`); }
  console.log(`  ─────────────────────────\n`);
  process.exit(failed > 0 ? 1 : 0);
}

main();
