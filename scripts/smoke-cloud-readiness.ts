#!/usr/bin/env tsx
/**
 * AgentHR Cloud Readiness Smoke Test — V0.6
 * Checks that the project is configured correctly for cloud/demo deployment.
 * Usage: pnpm smoke:cloud
 */

import * as fs from 'fs';
import * as path from 'path';

const BASE = path.resolve('.');
let passed = 0;
let failed = 0;

function test(name: string, fn: () => boolean) {
  try {
    const ok = fn();
    if (ok) { passed++; console.log(`  PASS  ${name}`); }
    else { failed++; console.log(`  FAIL  ${name}`); }
  } catch (e: any) {
    failed++;
    console.log(`  FAIL  ${name} — ${e.message}`);
  }
}

function exists(rel: string): boolean {
  return fs.existsSync(path.join(BASE, rel));
}

function readFile(rel: string): string {
  return fs.readFileSync(path.join(BASE, rel), 'utf-8');
}

console.log('\n=== AgentHR V0.6 Cloud Readiness Smoke ===\n');

// ─── 1. Infrastructure files ─────────────────────────────
console.log('[1] Infrastructure files\n');

test('.env.example exists', () => exists('.env.example'));
test('Dockerfile exists', () => exists('Dockerfile'));
test('.dockerignore exists', () => exists('.dockerignore'));
test('docker-compose.demo.yml exists', () => exists('docker-compose.demo.yml'));

// ─── 2. Storage directories ────────────────────────────────
console.log('\n[2] Storage directories\n');

const storageDirs = ['storage/packages', 'storage/uploads', 'storage/extracted', 'storage/downloads'];
for (const d of storageDirs) {
  test(`${d} exists`, () => exists(d));
}

// ─── 3. Real agent packages ─────────────────────────────────
console.log('\n[3] Real agent packages\n');

const agentPackages = [
  'packages/real-agents/claude-code-workorder-reviewer',
  'packages/real-agents/construction-claim-reviewer',
  'packages/real-agents/contract-risk-summarizer',
];
for (const pkg of agentPackages) {
  test(`${path.basename(pkg)} exists`, () => exists(pkg));
}

// ─── 4. No .env or storage artifacts committed ───────────────
console.log('\n[4] Git hygiene (committed artifacts)\n');

import { execSync } from 'child_process';

function gitTracked(pattern: string): string[] {
  try {
    const out = execSync(`git ls-files ${pattern}`, { cwd: BASE, encoding: 'utf-8' }).trim();
    return out ? out.split('\n').filter(Boolean) : [];
  } catch {
    return [];
  }
}

const envTracked = gitTracked('.env');
test('.env is NOT tracked in git', () => {
  // .env itself should not be tracked
  const mainEnv = envTracked.filter((f) => f === '.env' || f.startsWith('.env') && !f.startsWith('.env.example'));
  return mainEnv.length === 0;
});

const storageTracked = gitTracked('storage/');
test('No storage artifacts committed (only .gitkeep allowed)', () => {
  const artifacts = storageTracked.filter((f) => !f.endsWith('.gitkeep'));
  return artifacts.length === 0;
});

// ─── 5. Route files exist ────────────────────────────────────
console.log('\n[5] API route files\n');

test('/api/health route exists', () => exists('src/app/api/health/route.ts'));
test('/api/v1/readiness route exists', () => exists('src/app/api/v1/readiness/route.ts'));

// ─── 6. .env.example mode checks ─────────────────────────────
console.log('\n[6] .env.example mode configuration\n');

if (exists('.env.example')) {
  const envContent = readFile('.env.example');

  const paymentModeLine = envContent.split('\n').find((l) => l.startsWith('PAYMENT_MODE='));
  test('PAYMENT_MODE in .env.example is mock', () => paymentModeLine?.includes('mock') ?? false);

  const runtimeModeLine = envContent.split('\n').find((l) => l.startsWith('RUNTIME_MODE='));
  test('RUNTIME_MODE in .env.example is mock', () => runtimeModeLine?.includes('mock') ?? false);
} else {
  test('.env.example not found — skipping mode checks', () => false);
}

// ─── Summary ─────────────────────────────────────────────────
console.log(`\n  Passed: ${passed}  Failed: ${failed}\n`);
process.exit(failed > 0 ? 1 : 0);
