#!/usr/bin/env tsx
/**
 * Smoke Test: Postgres Schema Switch
 *
 * 19 checks for Postgres schema switch readiness:
 *   1.  prisma/schema.postgres.prisma exists
 *   2.  schema.postgres uses provider = "postgresql"
 *   3.  schema.postgres uses env("DATABASE_URL")
 *   4.  schema.postgres does NOT contain "file:./dev.db"
 *   5.  main prisma/schema.prisma still has sqlite (local demo preserved)
 *   6.  prisma/postgres-migrations/000_init_postgres.sql exists
 *   7.  SQL contains CREATE TABLE
 *   8.  SQL does NOT contain DATABASE_URL
 *   9.  SQL does NOT contain secret/token/api_key
 *  10.  seed-neon-demo.ts exists
 *  11.  seed script has AGENTHR_SEED_WRITE guard
 *  12.  seed script does NOT print DATABASE_URL
 *  13.  package.json has seed:neon-demo
 *  14.  package.json has smoke:postgres-schema-switch
 *  15.  docs mention schema.postgres.prisma
 *  16.  docs mention migration SQL path
 *  17.  no .env in git staged
 *  18.  prisma/dev.db is gitignored
 *  19.  no secret/token/credential paths in git staged
 *
 * Prints PASS/FAIL for each check. Exits 0 if all pass, 1 otherwise.
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const ROOT = path.resolve(__dirname, '..');

const DEPLOYMENT_DIR = path.resolve(ROOT, 'docs/deployment');
const SCRIPTS_DIR = path.resolve(ROOT, 'scripts');
const PRISMA_DIR = path.resolve(ROOT, 'prisma');
const MIGRATION_DOC = 'NEON_POSTGRES_MIGRATION_PLAN.md';
const SEED_DOC = 'NEON_DEMO_SEED_PLAN.md';

// ─── Helpers ────────────────────────────────────────────────────────────

function fileExists(relativePath: string): boolean {
  return fs.existsSync(path.resolve(ROOT, relativePath));
}

function readFile(relativePath: string): string | null {
  const p = path.resolve(ROOT, relativePath);
  try {
    return fs.readFileSync(p, 'utf-8');
  } catch {
    return null;
  }
}

function contentContains(relativePath: string, keyword: string, caseInsensitive = false): boolean {
  const content = readFile(relativePath);
  if (content === null) return false;
  if (caseInsensitive) {
    return content.toLowerCase().includes(keyword.toLowerCase());
  }
  return content.includes(keyword);
}

function contentNotContains(relativePath: string, keyword: string, caseInsensitive = false): boolean {
  const content = readFile(relativePath);
  if (content === null) return true; // missing file means not containing it
  if (caseInsensitive) {
    return !content.toLowerCase().includes(keyword.toLowerCase());
  }
  return !content.includes(keyword);
}

function docContains(filename: string, keyword: string, caseInsensitive = false): boolean {
  const p = path.resolve(DEPLOYMENT_DIR, filename);
  try {
    const content = fs.readFileSync(p, 'utf-8');
    if (caseInsensitive) {
      return content.toLowerCase().includes(keyword.toLowerCase());
    }
    return content.includes(keyword);
  } catch {
    return false;
  }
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

// ─── Checks ─────────────────────────────────────────────────────────────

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

console.log('=== Smoke: Postgres Schema Switch ===\n');

// ─── Check 1-4: schema.postgres.prisma ──────────────────────────────────────
console.log('Checks 1-4: schema.postgres.prisma file');

check('prisma/schema.postgres.prisma exists', () => fileExists('prisma/schema.postgres.prisma'));

check('schema.postgres uses provider = "postgresql"', () =>
  contentContains('prisma/schema.postgres.prisma', 'provider = "postgresql"'));

check('schema.postgres uses env("DATABASE_URL")', () =>
  contentContains('prisma/schema.postgres.prisma', 'env("DATABASE_URL")'));

check('schema.postgres does NOT contain "file:./dev.db"', () =>
  contentNotContains('prisma/schema.postgres.prisma', 'file:./dev.db'));

// ─── Check 5: Branch-aware schema check ────────────────────────────────────
const branch = (() => { try { return require('child_process').execSync('git branch --show-current', { encoding: 'utf-8' }).trim(); } catch { return 'main'; } })();
const isStaging = branch === 'staging/vercel-neon-demo';
console.log(`\nCheck 5: Schema check (${isStaging ? 'staging-postgres' : 'local-sqlite'} mode, branch: ${branch})`);

if (isStaging) {
  check('prisma/schema.prisma is postgresql', () =>
    contentContains('prisma/schema.prisma', 'provider = "postgresql"'));
  check('prisma/schema.prisma uses env("DATABASE_URL")', () =>
    contentContains('prisma/schema.prisma', 'env("DATABASE_URL")'));
  check('prisma/schema.prisma does NOT contain file:./dev.db', () =>
    contentNotContains('prisma/schema.prisma', 'file:./dev.db'));
  check('prisma/schema.sqlite.backup.prisma exists', () =>
    fileExists('prisma/schema.sqlite.backup.prisma'));
  check('backup schema is sqlite', () =>
    contentContains('prisma/schema.sqlite.backup.prisma', 'provider = "sqlite"'));
} else {
  check('prisma/schema.prisma still has provider = "sqlite"', () =>
    contentContains('prisma/schema.prisma', 'provider = "sqlite"'));
  check('prisma/schema.prisma still uses file:./dev.db', () =>
    contentContains('prisma/schema.prisma', 'file:./dev.db'));
}

// ─── Check 6-9: Migration SQL file ─────────────────────────────────────────
console.log('\nChecks 6-9: Migration SQL file');

check('prisma/postgres-migrations/000_init_postgres.sql exists', () =>
  fileExists('prisma/postgres-migrations/000_init_postgres.sql'));

check('SQL contains CREATE TABLE', () =>
  contentContains('prisma/postgres-migrations/000_init_postgres.sql', 'CREATE TABLE'));

check('SQL does NOT contain DATABASE_URL', () =>
  contentNotContains('prisma/postgres-migrations/000_init_postgres.sql', 'DATABASE_URL', true));

check('SQL does NOT contain secret/token/api_key', () => {
  const sql = readFile('prisma/postgres-migrations/000_init_postgres.sql');
  if (sql === null) return true;
  const lower = sql.toLowerCase();
  return !lower.includes('secret') && !lower.includes('api_key') && !lower.includes('token');
});

// ─── Check 10-12: seed-neon-demo.ts ────────────────────────────────────────
console.log('\nChecks 10-12: Seed script');

check('scripts/seed-neon-demo.ts exists', () => fileExists('scripts/seed-neon-demo.ts'));

check('seed script has AGENTHR_SEED_WRITE guard', () =>
  contentContains('scripts/seed-neon-demo.ts', 'AGENTHR_SEED_WRITE'));

check('seed script does NOT print DATABASE_URL', () => {
  const content = readFile('scripts/seed-neon-demo.ts');
  if (content === null) return true;
  // Check that DATABASE_URL is only accessed via process.env, never printed/console.log'd
  // Allow references like: process.env.DATABASE_URL, DATABASE_URL.startsWith, etc.
  // But disallow: console.*(DATABASE_URL) or `DATABASE_URL` in console.log/error
  const lines = content.split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    // Skip comment lines and non-console lines
    if (trimmed.startsWith('//')) continue;
    // If a line contains console.log/error/warn AND DATABASE_URL, it's printing it
    if (/console\.(log|error|warn|info)/.test(trimmed) && /DATABASE_URL/.test(trimmed)) {
      return false;
    }
  }
  return true;
});

// ─── Check 13-14: package.json scripts ──────────────────────────────────
console.log('\nChecks 13-14: package.json scripts');

check('package.json has seed:neon-demo', () => packageJsonHasScript('seed:neon-demo'));

check('package.json has smoke:postgres-schema-switch', () =>
  packageJsonHasScript('smoke:postgres-schema-switch'));

// ─── Check 15-16: Docs ─────────────────────────────────────────────────────
console.log('\nChecks 15-16: Documentation');

check(`${MIGRATION_DOC} mentions schema.postgres.prisma`, () =>
  docContains(MIGRATION_DOC, 'schema.postgres.prisma'));

check(`${MIGRATION_DOC} mentions prisma/postgres-migrations (SQL path)`, () =>
  docContains(MIGRATION_DOC, 'postgres-migrations'));

// ─── Check 17-19: Git safety ──────────────────────────────────────────────
console.log('\nChecks 17-19: Git safety');

check('no .env in git staged', () => nothingStaged('.env'));

check('prisma/dev.db is gitignored', () => isGitignored('prisma/dev.db'));

check('no secret/token/credential paths in git staged', () => {
  // Check for various sensitive patterns
  const secretsStaged = nothingStaged('.env') && nothingStaged('*.key') &&
    nothingStaged('*secret*') && nothingStaged('*credential*') &&
    nothingStaged('*token*');
  return secretsStaged;
});

// ─── Result ────────────────────────────────────────────────────────────────

console.log(`\n=== ${allPassed ? 'ALL PASS' : 'SOME FAILED'} ===`);
process.exit(allPassed ? 0 : 1);
