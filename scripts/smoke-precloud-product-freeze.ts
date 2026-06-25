#!/usr/bin/env tsx
import * as fs from 'fs';
import * as path from 'path';

const BASE = path.resolve('.');
let passed = 0, failed = 0;
function test(name: string, fn: () => boolean) {
  try { const ok = fn(); console.log(`  ${ok ? '✅' : '❌'} ${name}`); ok ? passed++ : failed++; }
  catch (e: any) { failed++; console.log(`  ❌ ${name} — ${e.message}`); }
}

console.log('\n❄️ AgentHR V0.23 Pre-Cloud Product Freeze Smoke\n');

const doc = path.join(BASE, 'docs/product/PRECLOUD_PRODUCT_FREEZE_V0.23.md');
test('freeze doc exists', () => fs.existsSync(doc));
if (fs.existsSync(doc)) {
  const c = fs.readFileSync(doc, 'utf-8');
  test('covers browse/search', () => c.includes('search') || c.includes('Browse'));
  test('covers account', () => c.includes('account') || c.includes('Account'));
  test('covers upload', () => c.includes('upload') || c.includes('Upload'));
  test('covers admin review', () => c.includes('admin') || c.includes('Admin'));
  test('covers marketplace', () => c.includes('marketplace') || c.includes('Marketplace'));
  test('covers purchase/download', () => c.includes('purchase') || c.includes('download') || c.includes('Purchase'));
  test('covers API keys', () => c.includes('API') || c.includes('api'));
  test('covers reviews', () => c.includes('review') || c.includes('Review'));
  test('covers blocking items', () => c.includes('Blocker') || c.includes('blocking'));
  test('covers post-cloud actions', () => c.includes('Post-Cloud') || c.includes('First Actions'));
}

test('.env not staged', () => !fs.existsSync(path.join(BASE, '.env')));
test('dev.db gitignored', () => fs.readFileSync(path.join(BASE, '.gitignore'), 'utf-8').includes('*.db'));
test('all smoke scripts in package.json', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(BASE, 'package.json'), 'utf-8'));
  return Object.keys(pkg.scripts || {}).filter(k => k.startsWith('smoke:')).length >= 12;
});

console.log(`\n  Passed: ${passed}  Failed: ${failed}\n`);
process.exit(failed > 0 ? 1 : 0);
