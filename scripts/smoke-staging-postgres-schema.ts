#!/usr/bin/env tsx
import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';

const BASE = path.resolve('.');
let passed = 0, failed = 0;
function test(name: string, fn: () => boolean) {
  try { const ok = fn(); console.log(`  ${ok ? '✅' : '❌'} ${name}`); ok ? passed++ : failed++; }
  catch (e: any) { failed++; console.log(`  ❌ ${name} — ${e.message}`); }
}

console.log('\n🚀 AgentHR V0.16 Staging Postgres Schema Smoke\n');

const schema = fs.readFileSync(path.join(BASE, 'prisma/schema.prisma'), 'utf-8');
const sqliteBackup = path.join(BASE, 'prisma/schema.sqlite.backup.prisma');
const postgresSchema = path.join(BASE, 'prisma/schema.postgres.prisma');

test('branch is staging/vercel-neon-demo', () => {
  try {
    return execSync('git branch --show-current', { cwd: BASE, encoding: 'utf-8' }).trim() === 'staging/vercel-neon-demo';
  } catch { return false; }
});
test('schema.prisma provider = postgresql', () => schema.includes('provider = "postgresql"'));
test('schema.prisma uses env("DATABASE_URL")', () => schema.includes('env("DATABASE_URL")'));
test('schema.prisma does NOT contain file:./dev.db', () => !schema.includes('file:./dev.db'));
test('schema.sqlite.backup.prisma exists', () => fs.existsSync(sqliteBackup));
test('backup contains provider = sqlite', () => fs.readFileSync(sqliteBackup, 'utf-8').includes('provider = "sqlite"'));
test('schema.postgres.prisma exists', () => fs.existsSync(postgresSchema));
test('migration SQL exists', () => fs.existsSync(path.join(BASE, 'prisma/postgres-migrations/000_init_postgres.sql')));
test('seed-neon-demo exists', () => fs.existsSync(path.join(BASE, 'scripts/seed-neon-demo.ts')));
test('no .env staged', () => !fs.existsSync(path.join(BASE, '.env')));
test('prisma/dev.db gitignored', () => fs.readFileSync(path.join(BASE, '.gitignore'), 'utf-8').includes('*.db'));
test('no .vercel/project.json staged', () => !fs.existsSync(path.join(BASE, '.vercel/project.json')));
test('no secret/token path', () => {
  const p = path.join(BASE, '.env');
  return !fs.existsSync(p) || fs.readFileSync(p, 'utf-8').trim() === '';
});

console.log(`\n  Passed: ${passed}  Failed: ${failed}\n`);
process.exit(failed > 0 ? 1 : 0);
