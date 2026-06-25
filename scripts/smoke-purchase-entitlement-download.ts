#!/usr/bin/env tsx
import * as fs from 'fs';
import * as path from 'path';

const BASE = path.resolve('.');
let passed = 0, failed = 0;
function test(name: string, fn: () => boolean) {
  try { const ok = fn(); console.log(`  ${ok ? '✅' : '❌'} ${name}`); ok ? passed++ : failed++; }
  catch (e: any) { failed++; console.log(`  ❌ ${name} — ${e.message}`); }
}

console.log('\n🛒 AgentHR V0.18 Purchase Entitlement Download Smoke\n');

test('checkout page exists', () => fs.existsSync(path.join(BASE, 'src/app/checkout/[agent]/page.tsx')));
test('checkout success page exists', () => fs.existsSync(path.join(BASE, 'src/app/checkout/[agent]/success/page.tsx')));
test('orders page exists', () => fs.existsSync(path.join(BASE, 'src/app/orders/[orderNo]/page.tsx')));
test('dashboard downloads page exists', () => fs.existsSync(path.join(BASE, 'src/app/dashboard/downloads/page.tsx')));
test('API download route exists', () => fs.existsSync(path.join(BASE, 'src/app/api/v1/downloads/[grantId]/route.ts')));
test('checkout page has mock payment note', () => {
  const c = fs.readFileSync(path.join(BASE, 'src/app/checkout/[agent]/page.tsx'), 'utf-8');
  return c.includes('mock') || c.includes('模拟') || c.includes('Mock');
});
test('no .env staged', () => !fs.existsSync(path.join(BASE, '.env')));
test('dev.db gitignored', () => fs.readFileSync(path.join(BASE, '.gitignore'), 'utf-8').includes('*.db'));

console.log(`\n  Passed: ${passed}  Failed: ${failed}\n`);
process.exit(failed > 0 ? 1 : 0);
