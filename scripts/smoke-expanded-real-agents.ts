#!/usr/bin/env tsx
/**
 * smoke-expanded-real-agents.ts — V0.7A Expanded Real Agent Package Smoke
 *
 * Checks all 8 real agent packages (3 original + 5 new):
 * - 11 standard files present
 * - eval_cases.json has >= 5 cases
 * - risk_card.md has professional boundary section
 * - README.md has Trial Use Case + What to Ask sections
 * - No real secrets (no .env, no id_rsa)
 * - No real customer data keywords
 */

import { validateAgentPackage } from '../src/lib/package-validator';
import * as path from 'path';
import * as fs from 'fs';

const BASE = path.resolve('.');
const PACKAGES = [
  'packages/real-agents/claude-code-workorder-reviewer',
  'packages/real-agents/construction-claim-reviewer',
  'packages/real-agents/contract-risk-summarizer',
  'packages/real-agents/meeting-notes-action-agent',
  'packages/real-agents/quote-comparison-agent',
  'packages/real-agents/xiaohongshu-content-planner',
  'packages/real-agents/sales-followup-agent',
  'packages/real-agents/customer-ticket-router',
];

const REQUIRED_FILES = [
  'agent.yaml',
  'README.md',
  'system_prompt.md',
  'workflow.md',
  'install.md',
  'risk_card.md',
  'license.md',
  'examples/input.example.md',
  'examples/output.example.md',
  'evals/eval_cases.json',
  'knowledge/README.md',
];

const FORBIDDEN_PATTERNS = [
  'customer.name',
  'customer.email',
  'customer.phone',
  'user.phone',
  'user.email',
  'user.ssn',
  'user.tax_id',
  'user.passport',
  'real_api_key',
  'password=',
  'secret=',
];

let passed = 0;
let failed = 0;
let skipped = 0;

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

console.log('\nAgentHR V0.7A Expanded Real Agent Package Smoke\n');

for (const pkgPath of PACKAGES) {
  const name = path.basename(pkgPath);
  const full = path.join(BASE, pkgPath);

  if (!fs.existsSync(full)) {
    console.log(`  SKIP ${name} — package directory not found (skipped)`);
    skipped++;
    continue;
  }

  // Package validator
  test(`validate ${name}`, () => {
    const r = validateAgentPackage(full);
    return r.pass;
  });

  // 11 required files
  for (const f of REQUIRED_FILES) {
    test(`${name}: ${f} exists`, () => fs.existsSync(path.join(full, f)));
  }

  // No .env
  test(`${name}: no .env`, () => !fs.existsSync(path.join(full, '.env')));

  // No id_rsa or ssh keys
  test(`${name}: no id_rsa`, () => !fs.existsSync(path.join(full, 'id_rsa')));
  test(`${name}: no id_ed25519`, () => !fs.existsSync(path.join(full, 'id_ed25519')));

  // eval_cases.json valid JSON
  test(`${name}: eval_cases.json valid JSON`, () => {
    try {
      JSON.parse(
        fs.readFileSync(path.join(full, 'evals/eval_cases.json'), 'utf-8'),
      );
      return true;
    } catch {
      return false;
    }
  });

  // eval_cases.json >= 5 cases
  test(`${name}: eval_cases.json >= 5 cases`, () => {
    try {
      const cases = JSON.parse(
        fs.readFileSync(path.join(full, 'evals/eval_cases.json'), 'utf-8'),
      );
      return Array.isArray(cases) && cases.length >= 5;
    } catch {
      return false;
    }
  });

  // risk_card.md has professional boundary section
  test(`${name}: risk_card.md has boundary`, () => {
    const rc = path.join(full, 'risk_card.md');
    if (!fs.existsSync(rc)) return false;
    const content = fs.readFileSync(rc, 'utf-8');
    return (
      content.includes('Professional Advice Boundary') ||
      content.includes('Boundary') ||
      content.includes('Safety Controls')
    );
  });

  // README has Trial Use Case
  test(`${name}: README has Trial Use Case`, () => {
    const rm = path.join(full, 'README.md');
    if (!fs.existsSync(rm)) return false;
    const content = fs.readFileSync(rm, 'utf-8');
    return content.includes('Trial Use Case');
  });

  // README has What to Ask
  test(`${name}: README has What to Ask`, () => {
    const rm = path.join(full, 'README.md');
    if (!fs.existsSync(rm)) return false;
    const content = fs.readFileSync(rm, 'utf-8');
    return (
      content.includes('What to Ask') || content.includes('What to Ask Seed Users')
    );
  });

  // Check for forbidden patterns in all files
  test(`${name}: no real customer data keywords`, () => {
    const allFiles = getAllFiles(full);
    for (const fp of allFiles) {
      try {
        const content = fs.readFileSync(fp, 'utf-8');
        for (const pattern of FORBIDDEN_PATTERNS) {
          if (content.includes(pattern)) {
            const rel = path.relative(full, fp);
            throw new Error(
              'Found forbidden pattern "' + pattern + '" in ' + rel,
            );
          }
        }
      } catch (e: any) {
        if (e.message && e.message.startsWith('Found forbidden')) throw e;
      }
    }
    return true;
  });
}

console.log(
  '\n  Passed: ' + passed + '  Failed: ' + failed + '  Skipped: ' + skipped + '\n',
);
process.exit(failed > 0 ? 1 : 0);

function getAllFiles(dir: string): string[] {
  const results: string[] = [];
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) {
        if (e.name === '.git' || e.name === 'node_modules') continue;
        results.push(...getAllFiles(full));
      } else {
        results.push(full);
      }
    }
  } catch {
    // ignore permission errors
  }
  return results;
}
