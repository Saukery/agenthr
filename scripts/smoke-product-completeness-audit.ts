#!/usr/bin/env tsx
import * as fs from 'fs';
import * as path from 'path';

const BASE = path.resolve('.');
let passed = 0, failed = 0;

function test(name: string, fn: () => boolean) {
  try { const ok = fn(); console.log(`  ${ok ? '✅' : '❌'} ${name}`); ok ? passed++ : failed++; }
  catch (e: any) { failed++; console.log(`  ❌ ${name} — ${e.message}`); }
}

console.log('\n📋 AgentHR V0.10 Product Completeness Audit Smoke\n');

const AUDIT = path.join(BASE, 'docs/product/PRODUCT_COMPLETENESS_AUDIT_V0.10.md');
test('audit doc exists', () => fs.existsSync(AUDIT));

if (fs.existsSync(AUDIT)) {
  const content = fs.readFileSync(AUDIT, 'utf-8');
  test('mentions Chinese acceptance path', () => content.includes('中文') || content.includes('Chinese'));
  test('mentions English acceptance path', () => content.includes('English'));
  test('mentions mock-only / demo-only boundary', () => content.includes('Mock') || content.includes('Demo') || content.includes('demo'));
  test('mentions not-yet-complete capabilities', () => content.includes('Not Yet'));
  test('mentions getagenthr.com blocking items', () => content.includes('getagenthr.com') || content.includes('Blocking'));
  test('mentions no real payment', () => content.toLowerCase().includes('real payment') || content.includes('真实支付'));
  test('mentions no real auth', () => content.includes('auth') || content.includes('account system') || content.includes('login'));
  test('mentions no real LLM', () => content.includes('LLM') && (content.includes('real') || content.includes('真实')));
  test('mentions admin protection', () => content.includes('admin'));
} else {
  test('audit doc exists (skipped)', () => false);
}

// Security
test('no .env staged', () => !fs.existsSync(path.join(BASE, '.env')));
test('prisma/dev.db is gitignored', () => {
  const gi = fs.existsSync(path.join(BASE, '.gitignore')) ? fs.readFileSync(path.join(BASE, '.gitignore'), 'utf-8') : '';
  return gi.includes('*.db') || gi.includes('dev.db');
});

console.log(`\n  Passed: ${passed}  Failed: ${failed}\n`);
process.exit(failed > 0 ? 1 : 0);
