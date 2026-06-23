#!/usr/bin/env tsx
import * as fs from 'fs';
import * as path from 'path';

const BASE = path.resolve('.');
let passed = 0, failed = 0;

function test(name: string, fn: () => boolean) {
  try { const ok = fn(); console.log(`  ${ok ? '✅' : '❌'} ${name}`); ok ? passed++ : failed++; }
  catch (e: any) { failed++; console.log(`  ❌ ${name} — ${e.message}`); }
}

console.log('\n🌱 AgentHR V0.7 Seed Trial Readiness\n');

// Infrastructure
test('/demo page exists', () => fs.existsSync(path.join(BASE, 'src/app/demo/page.tsx')));
test('smoke-seed-trial script exists', () => fs.existsSync(path.join(BASE, 'scripts/smoke-seed-trial-readiness.ts')));

// Docs
const docs = ['DOMAIN_BRAND_PREP_V0_7.md', 'SEED_USER_TRIAL_PLAYBOOK_V0_7.md', 'SEED_USER_FEEDBACK_FORM.md', 'SEED_USER_INVITATION_COPY.md'];
for (const d of docs) test(`docs/${d}`, () => fs.existsSync(path.join(BASE, 'docs', d)));

// .env.example hygiene
const envContent = fs.readFileSync(path.join(BASE, '.env.example'), 'utf-8');
test('.env.example no real_private_key', () => !envContent.includes('real_private_key'));
test('.env.example no app_private_key', () => !envContent.includes('app_private_key'));
test('.env.example no never_commit_real', () => !envContent.includes('never_commit_real'));
test('.env.example has DO_NOT_COMMIT', () => envContent.includes('DO_NOT_COMMIT_ACTUAL_KEY'));

// Real agent packages
const agents = ['claude-code-workorder-reviewer', 'construction-claim-reviewer', 'contract-risk-summarizer'];
for (const a of agents) {
  const ap = path.join(BASE, 'packages/real-agents', a);
  test(`${a} exists`, () => fs.existsSync(ap));
  const readme = fs.readFileSync(path.join(ap, 'README.md'), 'utf-8');
  test(`${a} has Trial Use Case`, () => readme.includes('Trial') || readme.includes('试用') || readme.includes('trial'));
  const risk = fs.readFileSync(path.join(ap, 'risk_card.md'), 'utf-8');
  test(`${a} has Not professional advice`, () => risk.includes('professional') || risk.includes('legal advice') || risk.includes('免责'));
}

// Git hygiene
test('no .env committed', () => !fs.existsSync(path.join(BASE, '.env')));
test('no .env committed', () => !fs.existsSync(path.join(BASE, '.env')));

console.log(`\n  Passed: ${passed}  Failed: ${failed}\n`);
process.exit(failed > 0 ? 1 : 0);
