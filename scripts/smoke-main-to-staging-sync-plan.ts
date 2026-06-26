#!/usr/bin/env tsx
import * as fs from 'fs';
import * as path from 'path';

const BASE = path.resolve('.');
let p = 0;
let f = 0;

function t(name: string, fn: () => boolean) {
  try {
    const ok = fn();
    console.log(`  ${ok ? '✅' : '❌'} ${name}`);
    ok ? p++ : f++;
  } catch (e: any) {
    f++;
    console.log(`  ❌ ${name} — ${e.message}`);
  }
}

console.log('\n🔬 V0.27 Main→Staging Sync Plan Smoke\n');

// 1. Sync plan doc exists
t('MAIN_TO_STAGING_SYNC_PLAN_V0.27.md exists', () =>
  fs.existsSync(path.join(BASE, 'docs/deployment/MAIN_TO_STAGING_SYNC_PLAN_V0.27.md'))
);

const doc = fs.readFileSync(
  path.join(BASE, 'docs/deployment/MAIN_TO_STAGING_SYNC_PLAN_V0.27.md'),
  'utf-8'
);

// 2. Mentions staging/vercel-neon-demo
t('doc mentions staging/vercel-neon-demo', () =>
  doc.includes('vercel-neon-demo') || (doc.includes('staging') && doc.includes('Neon'))
);

// 3. Mentions merge --no-ff
t('doc mentions merge --no-ff', () => doc.includes('--no-ff'));

// 4. Mentions Postgres schema preservation
t('doc mentions Postgres schema preservation', () =>
  doc.includes('Postgres') && doc.includes('schema')
);

// 5. Mentions no force push
t('doc mentions no force push', () =>
  doc.includes('force') && (doc.includes('--force') || doc.includes('NOT'))
);

// 6. Mentions no DATABASE_URL commit
t('doc mentions no DATABASE_URL commit', () =>
  doc.includes('DATABASE_URL') && doc.includes('env')
);

// 7. Mentions no deployment
t('doc mentions not deploying', () =>
  doc.includes('NOT EXECUTED') || doc.includes('not deploying') || doc.includes('Not Executing')
);

// 8-9. No .env / dev.db in git staging
import { execSync } from 'child_process';
const stagedFiles = execSync('git diff --cached --name-only', { cwd: BASE }).toString().trim();
t('no .env staged for commit', () => !stagedFiles.includes('.env'));
t('no dev.db staged for commit', () => !stagedFiles.includes('dev.db'));

console.log(`\n📊 Result: ${p} passed, ${f} failed (${p + f} total)\n`);
