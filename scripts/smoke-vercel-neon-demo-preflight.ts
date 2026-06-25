/**
 * smoke-vercel-neon-demo-preflight.ts
 *
 * 15 pre-flight checks for Vercel + Neon demo deployment readiness.
 * Run before deploying to verify docs, components, and config are in place.
 *
 * Usage: pnpm smoke:vercel-neon-demo-preflight
 */

import { existsSync, readFileSync } from 'fs';
import { resolve } from 'path';
import { execSync } from 'child_process';

const ROOT = resolve(__dirname, '..');

interface Check {
  id: number;
  name: string;
  pass: boolean;
  detail: string;
}

const results: Check[] = [];

function check(id: number, name: string, pass: boolean, detail: string) {
  results.push({ id, name, pass, detail });
}

function fileExists(relative: string): boolean {
  return existsSync(resolve(ROOT, relative));
}

function fileContains(relative: string, ...keywords: string[]): boolean {
  const fp = resolve(ROOT, relative);
  if (!existsSync(fp)) return false;
  const content = readFileSync(fp, 'utf-8');
  return keywords.every((kw) => content.includes(kw));
}

// ─── Check 1: VERCEL_NEON_DEMO_DEPLOY_PLAN.md exists ──────────
check(
  1,
  'VERCEL_NEON_DEMO_DEPLOY_PLAN.md exists',
  fileExists('docs/deployment/VERCEL_NEON_DEMO_DEPLOY_PLAN.md'),
  'docs/deployment/VERCEL_NEON_DEMO_DEPLOY_PLAN.md'
);

// ─── Check 2: NEON_DATABASE_PREP.md exists ────────────────────
check(
  2,
  'NEON_DATABASE_PREP.md exists',
  fileExists('docs/deployment/NEON_DATABASE_PREP.md'),
  'docs/deployment/NEON_DATABASE_PREP.md'
);

// ─── Check 3: Docs mention Vercel and Neon ────────────────────
check(
  3,
  'VERCEL_NEON_DEMO_DEPLOY_PLAN.md mentions Vercel and Neon',
  fileContains('docs/deployment/VERCEL_NEON_DEMO_DEPLOY_PLAN.md', 'Vercel', 'Neon'),
  'Keywords: Vercel, Neon'
);

// ─── Check 4: Docs mention DATABASE_URL ───────────────────────
check(
  4,
  'NEON_DATABASE_PREP.md mentions DATABASE_URL',
  fileContains('docs/deployment/NEON_DATABASE_PREP.md', 'DATABASE_URL'),
  'Keyword: DATABASE_URL'
);

// ─── Check 5: Docs mention getagenthr.com ─────────────────────
check(
  5,
  'VERCEL_NEON_DEMO_DEPLOY_PLAN.md mentions getagenthr.com',
  fileContains('docs/deployment/VERCEL_NEON_DEMO_DEPLOY_PLAN.md', 'getagenthr.com'),
  'Keyword: getagenthr.com'
);

// ─── Check 6: Docs mention demo-only / mock-only ──────────────
check(
  6,
  'VERCEL_NEON_DEMO_DEPLOY_PLAN.md mentions demo-only / mock-only',
  fileContains('docs/deployment/VERCEL_NEON_DEMO_DEPLOY_PLAN.md', 'demo-only') ||
    fileContains('docs/deployment/VERCEL_NEON_DEMO_DEPLOY_PLAN.md', 'DEMO-ONLY'),
  'Keyword: demo-only or DEMO-ONLY'
);

// ─── Check 7: Docs mention no real payment ────────────────────
check(
  7,
  'VERCEL_NEON_DEMO_DEPLOY_PLAN.md mentions no real payment',
  fileContains('docs/deployment/VERCEL_NEON_DEMO_DEPLOY_PLAN.md', 'real payment') ||
    fileContains('docs/deployment/VERCEL_NEON_DEMO_DEPLOY_PLAN.md', 'Real payment'),
  'Keyword: real payment'
);

// ─── Check 8: Docs mention no real LLM ────────────────────────
check(
  8,
  'VERCEL_NEON_DEMO_DEPLOY_PLAN.md mentions no real LLM',
  fileContains('docs/deployment/VERCEL_NEON_DEMO_DEPLOY_PLAN.md', 'real LLM') ||
    fileContains('docs/deployment/VERCEL_NEON_DEMO_DEPLOY_PLAN.md', 'Real LLM'),
  'Keyword: real LLM'
);

// ─── Check 9: Docs mention no real auth ───────────────────────
check(
  9,
  'VERCEL_NEON_DEMO_DEPLOY_PLAN.md mentions no real auth',
  fileContains('docs/deployment/VERCEL_NEON_DEMO_DEPLOY_PLAN.md', 'no real auth') ||
    fileContains('docs/deployment/VERCEL_NEON_DEMO_DEPLOY_PLAN.md', 'No real auth'),
  'Keyword: no real auth'
);

// ─── Check 10: demo-only-banner component exists ──────────────
check(
  10,
  'demo-only-banner.tsx component exists',
  fileExists('src/components/demo-only-banner.tsx'),
  'src/components/demo-only-banner.tsx'
);

// ─── Check 11: admin-demo-warning component exists ────────────
check(
  11,
  'admin-demo-warning.tsx component exists',
  fileExists('src/components/admin-demo-warning.tsx'),
  'src/components/admin-demo-warning.tsx'
);

// ─── Check 12: Admin page imports AdminDemoWarning ────────────
check(
  12,
  'admin page imports AdminDemoWarning',
  fileContains('src/app/admin/page.tsx', 'AdminDemoWarning'),
  'src/app/admin/page.tsx contains AdminDemoWarning'
);

// ─── Check 13: package.json has smoke script ──────────────────
check(
  13,
  'package.json has smoke:vercel-neon-demo-preflight script',
  fileContains('package.json', 'smoke:vercel-neon-demo-preflight'),
  'package.json contains the script entry'
);

// ─── Check 14: No .env staged in git ──────────────────────────
(() => {
  let isClean = true;
  let detail = '';
  try {
    const staged = execSync('git diff --cached --name-only', {
      cwd: ROOT,
      encoding: 'utf-8',
    });
    if (staged.includes('.env') && !staged.includes('.env.example')) {
      isClean = false;
      detail = '.env file is staged in git';
    } else {
      detail = 'No .env staged';
    }
  } catch {
    detail = 'Could not check git status';
  }
  check(14, 'No .env staged in git', isClean, detail);
})();

// ─── Check 15: prisma/dev.db is gitignored ────────────────────
(() => {
  let isIgnored = false;
  let detail = '';
  try {
    const output = execSync('git check-ignore prisma/dev.db 2>/dev/null || echo "NOT_IGNORED"', {
      cwd: ROOT,
      encoding: 'utf-8',
    });
    isIgnored = output.trim() !== 'NOT_IGNORED' && output.trim().length > 0;
    detail = isIgnored ? 'prisma/dev.db is gitignored' : 'prisma/dev.db is NOT gitignored';
  } catch {
    detail = 'Could not check gitignore status';
  }
  check(15, 'prisma/dev.db is gitignored', isIgnored, detail);
})();

// ─── Report ────────────────────────────────────────────────────
const passed = results.filter((r) => r.pass);
const failed = results.filter((r) => !r.pass);

console.log('\n=== Vercel + Neon Demo Preflight ===\n');

for (const r of results) {
  const icon = r.pass ? 'PASS' : 'FAIL';
  console.log(`  [${icon}]  Check ${r.id}: ${r.name}`);
  console.log(`         ${r.detail}`);
  console.log();
}

console.log(`---`);
console.log(`Total: ${results.length} | Passed: ${passed.length} | Failed: ${failed.length}`);
console.log();

if (failed.length > 0) {
  console.log('FAILED CHECKS:');
  for (const f of failed) {
    console.log(`  - (${f.id}) ${f.name}: ${f.detail}`);
  }
  console.log();
  process.exit(1);
} else {
  console.log('All checks passed. Ready for Vercel + Neon demo deployment.');
  process.exit(0);
}
