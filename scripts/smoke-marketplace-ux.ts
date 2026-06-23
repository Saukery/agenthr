#!/usr/bin/env tsx
import * as fs from 'fs';
import * as path from 'path';

const BASE = path.resolve('.');
let passed = 0, failed = 0;
function test(name: string, fn: () => boolean) {
  try { const ok = fn(); console.log(`  ${ok ? '✅' : '❌'} ${name}`); ok ? passed++ : failed++; }
  catch (e: any) { failed++; console.log(`  ❌ ${name} — ${e.message}`); }
}

console.log('\n🏪 AgentHR V0.7B.3 Marketplace UX Smoke\n');

// Nav
const navCode = fs.readFileSync(path.join(BASE, 'src/components/site-nav.tsx'), 'utf-8');
test('nav has no /demo in ITEMS', () => !navCode.includes("'/demo'"));
test('nav has no ADMIN_ITEMS', () => !navCode.includes('ADMIN_ITEMS'));
test('nav has /agents', () => navCode.includes("'/agents'"));
test('nav has /pricing', () => navCode.includes("'/pricing'"));
test('nav has /developers', () => navCode.includes("'/developers'"));

// Agent ratings
test('agent-ratings.ts exists', () => fs.existsSync(path.join(BASE, 'src/lib/agent-ratings.ts')));
const ratingsCode = fs.readFileSync(path.join(BASE, 'src/lib/agent-ratings.ts'), 'utf-8');
test('platformScore for workorder', () => ratingsCode.includes("claude-code-workorder-reviewer"));
test('platformScore for contract', () => ratingsCode.includes("contract-risk-summarizer"));
test('verified reviews exist', () => ratingsCode.includes('verifiedPurchase'));
test('ratings have userRatingAvg', () => ratingsCode.includes('userRatingAvg'));

// Agent catalog
const catCode = fs.readFileSync(path.join(BASE, 'src/lib/agent-catalog.ts'), 'utf-8');
test('catalog has status categories', () => catCode.includes("ready"));

// Demo page internal
const demoCode = fs.readFileSync(path.join(BASE, 'src/app/demo/page.tsx'), 'utf-8');
test('demo marked internal', () => demoCode.includes('Internal') || demoCode.includes('Not a Product'));

// Security
test('no .env', () => !fs.existsSync(path.join(BASE, '.env')));
test('.env.example uses DO_NOT_COMMIT', () => {
  const e = fs.readFileSync(path.join(BASE, '.env.example'), 'utf-8');
  return e.includes('DO_NOT_COMMIT_ACTUAL_KEY');
});
test('.gitignore covers storage', () => {
  const gi = fs.readFileSync(path.join(BASE, '.gitignore'), 'utf-8');
  return gi.includes('storage/');
});

console.log(`\n  Passed: ${passed}  Failed: ${failed}\n`);
process.exit(failed > 0 ? 1 : 0);
