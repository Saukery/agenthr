#!/usr/bin/env tsx
import { validateAgentPackage } from '../src/lib/package-validator';
import * as path from 'path';
import * as fs from 'fs';

const BASE = path.resolve('.');
const PACKAGES = [
  'packages/real-agents/claude-code-workorder-reviewer',
  'packages/real-agents/construction-claim-reviewer',
  'packages/real-agents/contract-risk-summarizer',
];
let passed = 0, failed = 0;

function test(name: string, fn: () => boolean) {
  try { const ok = fn(); console.log(`  ${ok ? '✅' : '❌'} ${name}`); ok ? passed++ : failed++; }
  catch (e: any) { failed++; console.log(`  ❌ ${name} — ${e.message}`); }
}

console.log('\n📦 AgentHR V0.5C Real Agent Package Smoke\n');

for (const pkgPath of PACKAGES) {
  const name = path.basename(pkgPath);
  const full = path.join(BASE, pkgPath);
  test(`validate ${name}`, () => { const r = validateAgentPackage(full); return r.pass; });
  const required = ['agent.yaml','README.md','system_prompt.md','workflow.md','install.md','risk_card.md','license.md','examples/input.example.md','examples/output.example.md','evals/eval_cases.json','knowledge/README.md'];
  for (const f of required) test(`${name}: ${f} exists`, () => fs.existsSync(path.join(full, f)));
  test(`${name}: no .env`, () => !fs.existsSync(path.join(full, '.env')));
  test(`${name}: no id_rsa`, () => !fs.existsSync(path.join(full, 'id_rsa')));
  test(`${name}: eval_cases.json valid`, () => { try { JSON.parse(fs.readFileSync(path.join(full, 'evals/eval_cases.json'),'utf-8')); return true; } catch { return false; } });
}

console.log(`\n  Passed: ${passed}  Failed: ${failed}\n`);
process.exit(failed > 0 ? 1 : 0);
