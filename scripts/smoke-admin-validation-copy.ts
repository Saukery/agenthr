#!/usr/bin/env tsx
/**
 * V0.31E Admin Validation Copy Smoke
 * Usage: pnpm smoke:admin-validation-copy
 *
 * Verifies:
 *   1. Admin submissions list does NOT contain "FAIL clean"
 *   2. Admin submissions list does NOT contain "FAIL / Clean"
 *   3. Detail page has fallback for FAIL+no issues
 *   4. PASS+empty issues can show Clean
 *   5. FAIL+empty issues shows No issue details available
 *   6. Chinese fallback present
 *   7. No .env staged
 *   8. prisma/dev.db gitignored
 */

import * as fs from 'fs';
import * as path from 'path';

const BASE = path.resolve('.');
let p = 0, f = 0;
const failures: string[] = [];

function t(name: string, fn: () => boolean) {
  try {
    const ok = fn();
    if (ok) { p++; console.log(`  ✅ ${name}`); }
    else { f++; failures.push(name); console.log(`  ❌ ${name}`); }
  } catch (e: any) {
    f++; failures.push(name);
    console.log(`  ❌ ${name} — ${e.message || e}`);
  }
}

console.log('\n📋 V0.31E Admin Validation Copy Smoke\n');

const listContent = fs.readFileSync(path.join(BASE, 'src/app/admin/submissions/page.tsx'), 'utf-8');
const detailContent = fs.readFileSync(path.join(BASE, 'src/app/admin/submissions/[id]/page.tsx'), 'utf-8');

// ── 1. List page: no "FAIL clean" ──
t('list page does NOT contain "FAIL clean"', () => {
  // Verify: the !passed branch shows "no details", not "clean"
  // Pattern: "!passed" is followed by "no details" in the same conditional block
  const afterNotPassed = listContent.split('!passed')[1]?.split(')')[0] || '';
  return !afterNotPassed.includes('clean') && afterNotPassed.includes('no details');
});

// ── 2. List page: no "FAIL / Clean" ──
t('list page does NOT contain "FAIL / Clean"', () =>
  !listContent.includes('FAIL / Clean') && !listContent.includes('FAIL / clean'));

// ── 3. List page: PASS clean still works ──
t('list page: PASS + empty issues shows "clean"', () =>
  listContent.includes('passed') && listContent.includes('clean'));

// ── 4. List page: FAIL + empty shows "no details" ──
t('list page: FAIL + empty issues shows "no details"', () =>
  listContent.includes('no details'));

// ── 5. Detail page: FAIL branch shows "No issue details", not "clean" ──
t('detail page: FAIL+empty shows "No issue details available"', () =>
  detailContent.includes('No issue details available') && detailContent.includes('暂无详细问题'));

t('detail page: "clean" only appears in PASS branch, not FAIL', () => {
  const afterPassedTrue = detailContent.split('validationPassed === true')[1]?.split(':')[0] || '';
  const afterPassedFalse = detailContent.split('validationPassed === false')[1]?.split(':')[0] || '';
  return afterPassedTrue.includes('Clean') && !afterPassedFalse.includes('Clean');
});

// ── 6. Detail page: Chinese fallback for no details ──
t('detail page: has Chinese fallback "暂无详细问题"', () =>
  detailContent.includes('暂无详细问题'));

// ── 8. Detail page: PASS+clean still works ──
t('detail page: PASS+empty shows "Clean — No validation issues found"', () =>
  detailContent.includes('Clean — No validation issues found'));

// ── 9. Detail page: validates using validationSummaryJson ──
t('detail page: parses validationSummaryJson for passed', () =>
  detailContent.includes('validationPassed') && detailContent.includes('vs.passed'));

// ── 10. No .env staged ──
t('no .env file exists', () => !fs.existsSync(path.join(BASE, '.env')));

// ── 11. dev.db gitignored ──
const gitignore = fs.readFileSync(path.join(BASE, '.gitignore'), 'utf-8');
t('dev.db gitignored', () => gitignore.includes('*.db'));

// ── 12. Forbidden patterns across both files ──
t('no "失败 / 干净" in any admin page', () => {
  return !listContent.includes('失败 / 干净') && !detailContent.includes('失败 / 干净');
});

console.log(`\n  Passed: ${p}  Failed: ${f}`);
if (failures.length) {
  console.log(`  Failures:\n    ${failures.join('\n    ')}`);
}
console.log('');
process.exit(f > 0 ? 1 : 0);
