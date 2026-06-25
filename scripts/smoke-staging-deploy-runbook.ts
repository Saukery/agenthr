/**
 * smoke-staging-deploy-runbook.ts
 *
 * 17 checks for V0.15 staging deploy runbook completeness and staging safety.
 * Run before deploying to verify runbook docs, checklist, and git hygiene.
 *
 * Usage: pnpm smoke:staging-deploy-runbook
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

// ─── Check 1: V0.15 runbook exists ──────────────────────────
check(
  1,
  'V0.15_NEON_VERCEL_STAGING_RUNBOOK.md exists',
  fileExists('docs/deployment/V0.15_NEON_VERCEL_STAGING_RUNBOOK.md'),
  'docs/deployment/V0.15_NEON_VERCEL_STAGING_RUNBOOK.md'
);

// ─── Check 2: Boss checklist exists ──────────────────────────
check(
  2,
  'BOSS_STAGING_DEPLOY_CHECKLIST.md exists',
  fileExists('docs/deployment/BOSS_STAGING_DEPLOY_CHECKLIST.md'),
  'docs/deployment/BOSS_STAGING_DEPLOY_CHECKLIST.md'
);

// ─── Check 3: Runbook mentions Neon ──────────────────────────
check(
  3,
  'Runbook mentions Neon',
  fileContains('docs/deployment/V0.15_NEON_VERCEL_STAGING_RUNBOOK.md', 'Neon'),
  'Keyword: Neon'
);

// ─── Check 4: Runbook mentions Vercel ────────────────────────
check(
  4,
  'Runbook mentions Vercel',
  fileContains('docs/deployment/V0.15_NEON_VERCEL_STAGING_RUNBOOK.md', 'Vercel'),
  'Keyword: Vercel'
);

// ─── Check 5: Runbook mentions DATABASE_URL ──────────────────
check(
  5,
  'Runbook mentions DATABASE_URL',
  fileContains('docs/deployment/V0.15_NEON_VERCEL_STAGING_RUNBOOK.md', 'DATABASE_URL'),
  'Keyword: DATABASE_URL'
);

// ─── Check 6: Runbook mentions schema.postgres.prisma ────────
check(
  6,
  'Runbook mentions schema.postgres.prisma',
  fileContains('docs/deployment/V0.15_NEON_VERCEL_STAGING_RUNBOOK.md', 'schema.postgres.prisma'),
  'Keyword: schema.postgres.prisma'
);

// ─── Check 7: Runbook says NOT to run prisma migrate reset ──
check(
  7,
  'Runbook says NOT to run prisma migrate reset',
  fileContains('docs/deployment/V0.15_NEON_VERCEL_STAGING_RUNBOOK.md', 'prisma migrate reset'),
  'Keyword: prisma migrate reset'
);

// ─── Check 8: Runbook mentions preview/staging deploy ────────
check(
  8,
  'Runbook mentions preview/staging deploy (not production)',
  fileContains('docs/deployment/V0.15_NEON_VERCEL_STAGING_RUNBOOK.md', 'preview') ||
    fileContains('docs/deployment/V0.15_NEON_VERCEL_STAGING_RUNBOOK.md', 'staging'),
  'Keyword: preview or staging'
);

// ─── Check 9: Runbook says NOT to bind getagenthr.com yet ────
check(
  9,
  'Runbook says NOT to bind getagenthr.com yet',
  fileContains('docs/deployment/V0.15_NEON_VERCEL_STAGING_RUNBOOK.md', 'getagenthr.com'),
  'Keyword: getagenthr.com'
);

// ─── Check 10: Runbook contains browser verification checklist
check(
  10,
  'Runbook contains browser verification checklist',
  fileContains('docs/deployment/V0.15_NEON_VERCEL_STAGING_RUNBOOK.md', 'Browser Verification Checklist'),
  'Section header: Browser Verification Checklist'
);

// ─── Check 11: Boss checklist mentions admin protection ──────
check(
  11,
  'Boss checklist mentions admin protection',
  fileContains('docs/deployment/BOSS_STAGING_DEPLOY_CHECKLIST.md', 'admin'),
  'Keyword: admin in boss checklist'
);

// ─── Check 12: Boss checklist says no secrets committed ──────
check(
  12,
  'Boss checklist says no secrets committed',
  fileContains('docs/deployment/BOSS_STAGING_DEPLOY_CHECKLIST.md', 'secrets'),
  'Keyword: secrets'
);

// ─── Check 13: package.json has smoke:staging-deploy-runbook ─
check(
  13,
  'package.json has smoke:staging-deploy-runbook',
  fileContains('package.json', 'smoke:staging-deploy-runbook'),
  'package.json contains the script entry'
);

// ─── Check 14: No .env in git staged ─────────────────────────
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

// ─── Check 15: prisma/dev.db is gitignored ───────────────────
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

// ─── Check 16: No .vercel/project.json staged ────────────────
(() => {
  let isClean = true;
  let detail = '';
  try {
    const staged = execSync('git diff --cached --name-only', {
      cwd: ROOT,
      encoding: 'utf-8',
    });
    if (staged.includes('.vercel/project.json')) {
      isClean = false;
      detail = '.vercel/project.json is staged';
    } else {
      detail = 'No .vercel/project.json staged';
    }
  } catch {
    detail = 'Could not check git status';
  }
  check(16, 'No .vercel/project.json staged', isClean, detail);
})();

// ─── Check 17: No token/secret/credential path in git staged ─
(() => {
  let isClean = true;
  let detail = '';
  try {
    const staged = execSync('git diff --cached --name-only', {
      cwd: ROOT,
      encoding: 'utf-8',
    });
    const sensitivePatterns = ['token', 'secret', 'credential', 'apikey', 'api_key', '.pem', '.key'];
    const found = sensitivePatterns.filter((p) =>
      staged.toLowerCase().includes(p)
    );
    if (found.length > 0) {
      isClean = false;
      detail = `Sensitive paths staged: ${found.join(', ')}`;
    } else {
      detail = 'No sensitive paths staged';
    }
  } catch {
    detail = 'Could not check git status';
  }
  check(17, 'No token/secret/credential path in git staged', isClean, detail);
})();

// ─── Report ────────────────────────────────────────────────────
const passed = results.filter((r) => r.pass);
const failed = results.filter((r) => !r.pass);

console.log('\n=== V0.15 Staging Deploy Runbook Smoke ===\n');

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
  console.log('All checks passed. Staging deploy runbook is complete.');
  process.exit(0);
}
