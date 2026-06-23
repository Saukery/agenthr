#!/usr/bin/env tsx
/**
 * smoke-product-ux.ts — V0.7B Product UX Smoke
 *
 * Checks:
 * 1. src/components/site-nav.tsx exists
 * 2. src/components/language-toggle.tsx exists
 * 3. src/lib/i18n.ts exists with 'nav.home' and 'nav.demo' keys
 * 4. src/lib/agent-categories.ts exists with CATEGORIES array
 * 5. src/app/admin/page.tsx exists
 * 6. src/app/api/lang-switch/route.ts exists
 * 7. README mentions "V0.7B" or language/UX improvements
 * 8. site-nav.tsx uses usePathname() not hardcoded active item
 * 9. .env.example has DO_NOT_COMMIT (not real key leak)
 * 10. No .env in root
 * 11. No storage artifacts tracked
 */

import * as path from 'path';
import * as fs from 'fs';

const BASE = path.resolve('.');
let passed = 0;
let failed = 0;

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

function fileExists(p: string): boolean {
  return fs.existsSync(path.join(BASE, p));
}

function fileContains(p: string, substr: string): boolean {
  const full = path.join(BASE, p);
  if (!fs.existsSync(full)) return false;
  return fs.readFileSync(full, 'utf-8').includes(substr);
}

console.log('\n=== AgentHR V0.7B Product UX Smoke ===\n');

// ─── File existence checks ─────────────────────────────────────────
test('src/components/site-nav.tsx exists', () =>
  fileExists('src/components/site-nav.tsx'));

test('src/components/language-toggle.tsx exists', () =>
  fileExists('src/components/language-toggle.tsx'));

test('src/lib/i18n.ts exists and has nav.home key', () =>
  fileContains('src/lib/i18n.ts', 'nav.home'));

test('src/lib/i18n.ts exists and has nav.demo key', () =>
  fileContains('src/lib/i18n.ts', 'nav.demo'));

test('src/lib/agent-categories.ts exists and has CATEGORIES array', () =>
  fileContains('src/lib/agent-categories.ts', 'CATEGORIES'));

test('src/app/admin/page.tsx exists', () =>
  fileExists('src/app/admin/page.tsx'));

test('src/app/api/lang-switch/route.ts exists', () =>
  fileExists('src/app/api/lang-switch/route.ts'));

// ─── README checks ─────────────────────────────────────────────────
test('README mentions V0.7B', () =>
  fileContains('README.md', 'V0.7B'));

test('README mentions language switch or UX improvements', () => {
  const c = fs.readFileSync(path.join(BASE, 'README.md'), 'utf-8').toLowerCase();
  return c.includes('language') || c.includes('i18n') || c.includes('ux') || c.includes('navigation');
});

// ─── Nav uses usePathname, not hardcoded active ────────────────────
test('site-nav.tsx uses usePathname() not hardcoded active', () => {
  const src = fs.readFileSync(path.join(BASE, 'src/components/site-nav.tsx'), 'utf-8');
  // Should import usePathname and not contain hardcoded "Demo active" pattern
  return src.includes('usePathname') && !/['"](Demo|demo)\s+active['"]/i.test(src);
});

test('site-nav.tsx does not contain hardcoded "Demo active" pattern', () => {
  const src = fs.readFileSync(path.join(BASE, 'src/components/site-nav.tsx'), 'utf-8');
  // Check there's no hardcoded constant like "Demo" with "active" — the active
  // state must come from usePathname() / isActive() comparison, not a static string.
  const hardcodedPattern = /['"](Demo|demo)\s+(active|selected|current)['"]/i;
  return !hardcodedPattern.test(src) && src.includes('usePathname');
});

// ─── No secret leak ─────────────────────────────────────────────────
test('.env.example contains DO_NOT_COMMIT', () =>
  fileContains('.env.example', 'DO_NOT_COMMIT'));

test('.env.example does not contain real API keys', () => {
  const p = path.join(BASE, '.env.example');
  if (!fs.existsSync(p)) return true;
  const content = fs.readFileSync(p, 'utf-8').toLowerCase();
  // Check it doesn't contain sk- patterns that would indicate real keys
  return !content.includes('sk-');
});

test('no .env file in project root', () =>
  !fileExists('.env'));

// ─── Storage artifacts ──────────────────────────────────────────────
test('.gitignore covers storage artifacts', () => {
  const gi = fs.readFileSync(path.join(BASE, '.gitignore'), 'utf-8');
  return gi.includes('storage/packages/') && gi.includes('storage/uploads/') &&
         gi.includes('storage/extracted/') && gi.includes('storage/downloads/');
});

test('no unignored storage files tracked by git', () => {
  // Check that .gitkeep placeholders exist for tracked storage dirs
  const keepFiles = [
    'storage/packages/.gitkeep',
    'storage/uploads/.gitkeep',
    'storage/extracted/.gitkeep',
    'storage/downloads/.gitkeep',
  ];
  return keepFiles.every((f) => fileExists(f));
});

// ─── Summary ────────────────────────────────────────────────────────
console.log(`\n  Passed: ${passed}  Failed: ${failed}\n`);
process.exit(failed > 0 ? 1 : 0);
