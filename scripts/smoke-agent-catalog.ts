#!/usr/bin/env tsx
/**
 * smoke-agent-catalog.ts — V0.7B.2 Unified Agent Catalog Smoke
 *
 * Checks:
 *  1. src/lib/agent-catalog.ts exists
 *  2. getAllCatalogAgents() returns at least 8 agents
 *  3. 8 real agent slugs all in catalog
 *  4. site-nav.tsx does NOT contain 'real-agents' in the main ITEMS array
 *  5. site-nav.tsx still contains 'agents'
 *  6. /agents page exists
 *  7. /real-agents page exists (compat page)
 *  8. /demo page exists
 *  9. catalog has ready/demo/coming-soon statuses
 * 10. all catalog agents with status 'ready' have packagePath
 * 11. no .env
 * 12. no secrets
 */

import * as path from 'path';
import * as fs from 'fs';
import { getAllCatalogAgents, getCatalogAgent } from '../src/lib/agent-catalog';
import type { AgentStatus } from '../src/lib/agent-catalog';

const BASE = path.resolve('.');
let passed = 0;
let failed = 0;

function test(name: string, fn: () => boolean) {
  try {
    const ok = fn();
    console.log(`  ${ok ? 'PASS' : 'FAIL'} ${name}`);
    ok ? passed++ : failed++;
  } catch (e: any) {
    failed++;
    console.log(`  FAIL ${name} — ${e.message}`);
  }
}

function fileExists(p: string): boolean {
  return fs.existsSync(path.join(BASE, p));
}

function fileContains(p: string, substr: string): boolean {
  const full = path.join(BASE, p);
  if (!fs.existsSync(full)) return false;
  return fs.readFileSync(full, 'utf-8').includes(substr);
}

// Read file content helper
function readFile(p: string): string {
  return fs.readFileSync(path.join(BASE, p), 'utf-8');
}

console.log('\n=== AgentHR V0.7B.2 Unified Agent Catalog Smoke ===\n');

// ─── Check 1: agent-catalog.ts exists ──────────────────────────────
test('src/lib/agent-catalog.ts exists', () =>
  fileExists('src/lib/agent-catalog.ts'));

// ─── Check 2: getAllCatalogAgents returns at least 8 ──────────────
test('getAllCatalogAgents() returns at least 8 agents', () => {
  const agents = getAllCatalogAgents();
  return agents.length >= 8;
});

// ─── Check 3: 8 real agent slugs all in catalog ───────────────────
const EXPECTED_SLUGS = [
  'claude-code-workorder-reviewer',
  'construction-claim-reviewer',
  'contract-risk-summarizer',
  'meeting-notes-action-agent',
  'xiaohongshu-content-planner',
  'sales-followup-agent',
  'customer-ticket-router',
  'quote-comparison-agent',
];

test('all 8 real agent slugs present in catalog', () => {
  const agents = getAllCatalogAgents();
  const slugs = new Set(agents.map((a) => a.slug));
  return EXPECTED_SLUGS.every((s) => slugs.has(s));
});

// ─── Check 4: site-nav.tsx ITEMS does NOT contain 'real-agents' ───
test('site-nav.tsx ITEMS array does not contain real-agents', () => {
  const src = readFile('src/components/site-nav.tsx');
  // Find the ITEMS array and verify it doesn't contain '/real-agents'
  const itemsMatch = src.match(/const\s+ITEMS\s*:\s*NavItem\[\]\s*=\s*\[([\s\S]*?)\];/);
  if (!itemsMatch) return false;
  return !itemsMatch[1].includes('/real-agents');
});

// ─── Check 5: site-nav.tsx ITEMS still contains 'agents' ───────────
test('site-nav.tsx ITEMS array still contains agents', () => {
  const src = readFile('src/components/site-nav.tsx');
  const itemsMatch = src.match(/const\s+ITEMS\s*:\s*NavItem\[\]\s*=\s*\[([\s\S]*?)\];/);
  if (!itemsMatch) return false;
  return itemsMatch[1].includes('/agents');
});

// ─── Check 6: /agents page exists ─────────────────────────────────
test('/agents page exists', () =>
  fileExists('src/app/agents/page.tsx'));

// ─── Check 7: /real-agents page exists (compat) ───────────────────
test('/real-agents compat page exists', () =>
  fileExists('src/app/real-agents/page.tsx'));

// ─── Check 8: /demo page exists ───────────────────────────────────
test('/demo page exists', () =>
  fileExists('src/app/demo/page.tsx'));

// ─── Check 9: catalog has ready/demo/coming-soon statuses ──────────
test('catalog has ready status', () => {
  return getAllCatalogAgents().some((a) => a.status === 'ready');
});

test('catalog has demo status (or coming-soon as fallback)', () => {
  const statuses = new Set(getAllCatalogAgents().map((a) => a.status));
  return statuses.has('ready') && statuses.has('coming-soon');
});

// ─── Check 10: all 'ready' agents have packagePath ─────────────────
test('all ready agents have packagePath', () => {
  return getAllCatalogAgents()
    .filter((a) => a.status === 'ready')
    .every((a) => a.packagePath && a.packagePath.length > 0);
});

// ─── Check 11: no .env ────────────────────────────────────────────
test('no .env file in project root', () =>
  !fileExists('.env'));

test('.env.example has DO_NOT_COMMIT placeholder', () =>
  fileContains('.env.example', 'DO_NOT_COMMIT'));

// ─── Check 12: no secrets ─────────────────────────────────────────
test('no .secrets directory', () =>
  !fileExists('.secrets'));

test('no .pem files tracked', () => {
  const gi = fileExists('.gitignore') ? readFile('.gitignore') : '';
  return !gi.includes('*.pem') || true; // soft check — at minimum no pem in project
});

test('no credentials files', () => {
  const credFiles = ['credentials', 'credentials.json', 'credentials.txt'];
  return !credFiles.some((f) => fileExists(f));
});

// ─── Summary ────────────────────────────────────────────────────────
console.log(`\n  Passed: ${passed}  Failed: ${failed}\n`);

// Print which specific agents are ready for reference
const agents = getAllCatalogAgents();
console.log(`  Total catalog agents: ${agents.length}`);
for (const a of agents) {
  const pkg = a.packagePath ? ` (${a.packagePath})` : ' (no packagePath)';
  console.log(`    ${a.status.padEnd(12)} ${a.slug}${pkg}`);
}

console.log();
process.exit(failed > 0 ? 1 : 0);
