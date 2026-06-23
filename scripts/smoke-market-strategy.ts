#!/usr/bin/env tsx
/**
 * smoke-market-strategy.ts — V0.7A Market Strategy Smoke
 *
 * Checks:
 * - AGENT_SELECTION_MATRIX.md exists
 * - MULTI_VERTICAL_AGENT_ROADMAP.md exists
 * - README includes "Hire AI agents for real work"
 * - /real-agents page includes Five Tracks
 * - No .env files leaked
 * - No storage artifacts committed
 */

import * as path from 'path';
import * as fs from 'fs';

const BASE = path.resolve('.');
let passed = 0;
let failed = 0;

function test(name: string, fn: () => boolean) {
  try {
    const ok = fn();
    console.log(`  ${ok ? '✅' : '❌'} ${name}`);
    ok ? passed++ : failed++;
  } catch (e: any) {
    failed++;
    console.log(`  ❌ ${name} — ${e.message}`);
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

console.log('\n📊 AgentHR V0.7A Market Strategy Smoke\n');

// ─── Docs exist ─────────────────────────────────────────────────────────
test('docs/AGENT_SELECTION_MATRIX.md exists', () =>
  fileExists('docs/AGENT_SELECTION_MATRIX.md'));

test('docs/MULTI_VERTICAL_AGENT_ROADMAP.md exists', () =>
  fileExists('docs/MULTI_VERTICAL_AGENT_ROADMAP.md'));

// ─── README positioning ────────────────────────────────────────────────
test('README includes "Hire AI agents"', () => {
  const c = fs.readFileSync(path.join(BASE, 'README.md'), 'utf-8').toLowerCase();
  return c.includes('hire ai agents');
});

test('README includes "V0.7A"', () =>
  fileContains('README.md', 'V0.7A'));

test('README has /real-agents route table entry', () =>
  fileContains('README.md', '/real-agents'));

test('README has Five Product Tracks section', () =>
  fileContains('README.md', 'Five Product Tracks'));

test('README lists all 5 track labels', () => {
  const labels = [
    'AI Workflow / Developer',
    'Document / Contract / Business',
    'Content / E-commerce',
    'Sales / Service / Ops',
    'Industry Vertical',
  ];
  const content = fs.readFileSync(path.join(BASE, 'README.md'), 'utf-8');
  return labels.every((l) => content.includes(l));
});

// ─── /real-agents page includes Five Tracks ────────────────────────────
test('/real-agents page includes "Why Five Tracks?"', () =>
  fileContains('src/app/real-agents/page.tsx', 'Why Five Tracks?'));

test('/real-agents page mentions all 8 agents', () => {
  const slugs = [
    'claude-code-workorder-reviewer',
    'contract-risk-summarizer',
    'meeting-notes-action-agent',
    'quote-comparison-agent',
    'xiaohongshu-content-planner',
    'sales-followup-agent',
    'customer-ticket-router',
    'construction-claim-reviewer',
  ];
  const content = fs.readFileSync(
    path.join(BASE, 'src/app/real-agents/page.tsx'),
    'utf-8',
  );
  return slugs.every((s) => content.includes(s));
});

// ─── No .env ──────────────────────────────────────────────────────────
test('no .env in project root', () =>
  !fileExists('.env'));

test('no .env.example leaks real secrets', () => {
  // .env.example is allowed, but should not contain real values
  const p = path.join(BASE, '.env.example');
  if (!fs.existsSync(p)) return true; // no .env.example → pass
  const content = fs.readFileSync(p, 'utf-8').toLowerCase();
  // Check for placeholder patterns that indicate real values were removed
  return !content.includes('sk-') && !content.includes('api_key=');
});

// ─── No storage artifacts ────────────────────────────────────────────
test('.gitignore covers storage artifacts', () => {
  const gi = fs.readFileSync(path.join(BASE, '.gitignore'), 'utf-8');
  return gi.includes('storage/') && gi.includes('.gitkeep');
});

// ─── package.json has new smoke scripts ───────────────────────────────
test('package.json has smoke:market script', () =>
  fileContains('package.json', 'smoke:market'));

test('package.json has smoke:expanded-real-agents script', () =>
  fileContains('package.json', 'smoke:expanded-real-agents'));

// ─── QA Checklist has V0.7A section ──────────────────────────────────
test('QA_CHECKLIST.md has V0.7A section', () =>
  fileContains('docs/QA_CHECKLIST.md', 'V0.7A'));

// ─── ROADMAP has V0.7A row ──────────────────────────────────────────
test('ROADMAP.md has V0.7A row', () =>
  fileContains('docs/ROADMAP.md', 'V0.7A'));

// ─── Commercialization analysis updated ──────────────────────────────
test('COMMERCIALIZATION_ANALYSIS.md mentions five tracks', () =>
  fileContains('docs/COMMERCIALIZATION_ANALYSIS.md', 'five tracks') ||
  fileContains('docs/COMMERCIALIZATION_ANALYSIS.md', 'Five Tracks') ||
  fileContains('docs/COMMERCIALIZATION_ANALYSIS.md', '5 tracks'));

// ─── Seed trial playbook includes new groups ─────────────────────────
test('SEED_USER_TRIAL_PLAYBOOK includes content creators', () =>
  fileContains('docs/SEED_USER_TRIAL_PLAYBOOK_V0_7.md', 'content creator') ||
  fileContains('docs/SEED_USER_TRIAL_PLAYBOOK_V0_7.md', 'Content'));

test('SEED_USER_TRIAL_PLAYBOOK includes sales/ops users', () =>
  fileContains('docs/SEED_USER_TRIAL_PLAYBOOK_V0_7.md', 'sales') ||
  fileContains('docs/SEED_USER_TRIAL_PLAYBOOK_V0_7.md', 'Sales') ||
  fileContains('docs/SEED_USER_TRIAL_PLAYBOOK_V0_7.md', 'ops') ||
  fileContains('docs/SEED_USER_TRIAL_PLAYBOOK_V0_7.md', 'Ops'));

// ─── Summary ─────────────────────────────────────────────────────────
console.log(`\n  Passed: ${passed}  Failed: ${failed}\n`);
process.exit(failed > 0 ? 1 : 0);
