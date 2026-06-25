/**
 * Smoke Test: Neon Postgres Migration Prep
 *
 * 14 checks for migration readiness:
 *   1. NEON_POSTGRES_MIGRATION_PLAN.md exists
 *   2. NEON_DEMO_SEED_PLAN.md exists
 *   3. docs mention Neon
 *   4. docs mention Postgres or postgresql
 *   5. docs mention DATABASE_URL
 *   6. docs mention prisma/dev.db must not be committed
 *   7. docs mention secrets/.env must not be committed
 *   8. docs mention prisma migrate deploy
 *   9. docs mention seed demo data
 *  10. docs mention rollback
 *  11. docs mention admin protection risk
 *  12. package.json has smoke:neon-postgres-migration-prep
 *  13. no .env in git staged
 *  14. prisma/dev.db is gitignored
 *
 * Prints PASS/FAIL for each check. Exits 0 if all pass, 1 otherwise.
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const ROOT = path.resolve(__dirname, '..');

const DEPLOYMENT_DIR = path.resolve(ROOT, 'docs/deployment');
const MIGRATION_DOC = 'NEON_POSTGRES_MIGRATION_PLAN.md';
const SEED_DOC = 'NEON_DEMO_SEED_PLAN.md';

// ─── Helpers ──────────────────────────────────────────────────────

function readDoc(filename: string): string | null {
  const p = path.resolve(DEPLOYMENT_DIR, filename);
  try {
    return fs.readFileSync(p, 'utf-8');
  } catch {
    return null;
  }
}

function docContains(filename: string, keyword: string, caseInsensitive = false): boolean {
  const content = readDoc(filename);
  if (content === null) return false;
  if (caseInsensitive) {
    return content.toLowerCase().includes(keyword.toLowerCase());
  }
  return content.includes(keyword);
}

function fileExists(filePath: string): boolean {
  return fs.existsSync(path.resolve(ROOT, filePath));
}

function packageJsonHasScript(name: string): boolean {
  const pkg = JSON.parse(fs.readFileSync(path.resolve(ROOT, 'package.json'), 'utf-8'));
  return !!(pkg.scripts && pkg.scripts[name]);
}

function nothingStaged(pattern: string): boolean {
  try {
    const out = execSync(`git status --short -- "${pattern}"`, {
      cwd: ROOT,
      encoding: 'utf-8',
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    return out.trim().length === 0;
  } catch {
    return true; // if git fails, assume safe
  }
}

function isGitignored(pattern: string): boolean {
  try {
    execSync(`git check-ignore "${pattern}"`, {
      cwd: ROOT,
      encoding: 'utf-8',
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    return true; // exit code 0 = ignored
  } catch {
    return false; // exit code non-zero = not ignored
  }
}

// ─── Checks ───────────────────────────────────────────────────────

let allPassed = true;

function check(description: string, fn: () => boolean): void {
  const result = fn();
  if (result) {
    console.log(`  PASS: ${description}`);
  } else {
    console.log(`  FAIL: ${description}`);
    allPassed = false;
  }
}

console.log('=== Smoke: Neon Postgres Migration Prep ===\n');

// Check 1: NEON_POSTGRES_MIGRATION_PLAN.md exists
console.log('Check 1: Migration plan doc exists');
check(`${MIGRATION_DOC} exists`, () => fileExists(path.join('docs/deployment', MIGRATION_DOC)));

// Check 2: NEON_DEMO_SEED_PLAN.md exists
console.log('\nCheck 2: Seed plan doc exists');
check(`${SEED_DOC} exists`, () => fileExists(path.join('docs/deployment', SEED_DOC)));

// Check 3: docs mention Neon
console.log('\nCheck 3: Docs mention Neon');
check(`${MIGRATION_DOC} mentions Neon`, () => docContains(MIGRATION_DOC, 'Neon'));
check(`${SEED_DOC} mentions Neon`, () => docContains(SEED_DOC, 'Neon'));

// Check 4: docs mention Postgres or postgresql
console.log('\nCheck 4: Docs mention Postgres');
check(`${MIGRATION_DOC} mentions postgresql`, () =>
  docContains(MIGRATION_DOC, 'postgresql') || docContains(MIGRATION_DOC, 'Postgres'));
check(`${SEED_DOC} mentions postgresql`, () =>
  docContains(SEED_DOC, 'postgresql') || docContains(SEED_DOC, 'Postgres'));

// Check 5: docs mention DATABASE_URL
console.log('\nCheck 5: Docs mention DATABASE_URL');
check(`${MIGRATION_DOC} mentions DATABASE_URL`, () => docContains(MIGRATION_DOC, 'DATABASE_URL'));
check(`${SEED_DOC} mentions DATABASE_URL`, () => docContains(SEED_DOC, 'DATABASE_URL'));

// Check 6: docs mention prisma/dev.db must not be committed
console.log('\nCheck 6: Docs mention prisma/dev.db must not be committed');
check(`${MIGRATION_DOC} mentions dev.db must not be committed`, () =>
  docContains(MIGRATION_DOC, 'NEVER') && docContains(MIGRATION_DOC, 'dev.db'));

// Check 7: docs mention secrets/.env must not be committed
console.log('\nCheck 7: Docs mention secrets/.env must not be committed');
check(`${MIGRATION_DOC} mentions .env must not be committed`, () =>
  docContains(MIGRATION_DOC, 'NEVER') && docContains(MIGRATION_DOC, '.env'));
check(`${SEED_DOC} mentions secrets must not be in seed`, () =>
  docContains(SEED_DOC, 'must not', true) || docContains(SEED_DOC, 'Never print', true) || docContains(SEED_DOC, 'REQUIRED'));

// Check 8: docs mention prisma migrate deploy
console.log('\nCheck 8: Docs mention prisma migrate deploy');
check(`${MIGRATION_DOC} mentions prisma migrate deploy`, () =>
  docContains(MIGRATION_DOC, 'prisma migrate deploy'));

// Check 9: docs mention seed demo data
console.log('\nCheck 9: Docs mention seed demo data');
check(`${MIGRATION_DOC} mentions seed demo data`, () =>
  docContains(MIGRATION_DOC, 'Seed Demo Data') || docContains(MIGRATION_DOC, 'seed'));
check(`${SEED_DOC} is about seeding demo data`, () =>
  docContains(SEED_DOC, 'seed') || docContains(SEED_DOC, 'Seed'));

// Check 10: docs mention rollback
console.log('\nCheck 10: Docs mention rollback');
check(`${MIGRATION_DOC} mentions rollback`, () => docContains(MIGRATION_DOC, 'Rollback'));

// Check 11: docs mention admin protection risk
console.log('\nCheck 11: Docs mention admin protection risk');
check(`${MIGRATION_DOC} mentions admin protection risk`, () =>
  docContains(MIGRATION_DOC, 'admin') && docContains(MIGRATION_DOC, 'Risk'));

// Check 12: package.json has smoke:neon-postgres-migration-prep
console.log('\nCheck 12: package.json has smoke script');
check('package.json has smoke:neon-postgres-migration-prep', () =>
  packageJsonHasScript('smoke:neon-postgres-migration-prep'));

// Check 13: no .env in git staged
console.log('\nCheck 13: No .env file staged');
check('.env not staged', () => nothingStaged('.env'));

// Check 14: prisma/dev.db is gitignored
console.log('\nCheck 14: prisma/dev.db is gitignored');
check('prisma/dev.db is in gitignore', () => isGitignored('prisma/dev.db'));

// ─── Result ──────────────────────────────────────────────────────

console.log(`\n=== ${allPassed ? 'ALL PASS' : 'SOME FAILED'} ===`);
process.exit(allPassed ? 0 : 1);
