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

console.log('\n🔬 V0.27 Final Local Pre-Cloud Closeout Smoke\n');

// 1. Doc exists
t('FINAL_LOCAL_PRECLOUD_CLOSEOUT_V0.27.md exists', () =>
  fs.existsSync(path.join(BASE, 'docs/product/FINAL_LOCAL_PRECLOUD_CLOSEOUT_V0.27.md'))
);

const doc = fs.readFileSync(
  path.join(BASE, 'docs/product/FINAL_LOCAL_PRECLOUD_CLOSEOUT_V0.27.md'),
  'utf-8'
);

// 2. Doc has completed capabilities table
t('doc has completed capabilities table', () =>
  doc.includes('Completed Capabilities') && doc.includes('|')
);

// 3. Doc has acceptance checklist
t('doc has acceptance checklist', () =>
  doc.includes('Acceptance Checklist') || doc.includes('Tomorrow Acceptance')
);

// 4. Doc has marketing boundaries (pre-cloud / demo / beta)
t('doc has marketing boundaries (pre-cloud / demo)', () =>
  doc.includes('Marketing Boundaries') &&
  (doc.includes('pre-cloud') || doc.includes('demo') || doc.includes('beta'))
);

// 5. Doc has deployment gaps
t('doc has deployment gaps', () =>
  doc.includes('Pre-Cloud Gaps') &&
  doc.includes('GitHub') && doc.includes('Neon') && doc.includes('Vercel')
);

// 6-7. No .env / dev.db in git staging
import { execSync } from 'child_process';
const stagedFiles = execSync('git diff --cached --name-only', { cwd: BASE }).toString().trim();
t('no .env staged for commit', () => !stagedFiles.includes('.env'));
t('no dev.db staged for commit', () => !stagedFiles.includes('dev.db'));

console.log(`\n📊 Result: ${p} passed, ${f} failed (${p + f} total)\n`);
