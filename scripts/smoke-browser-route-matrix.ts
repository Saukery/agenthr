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

console.log('\n🔬 V0.27 Browser Route Matrix Smoke\n');

// 1. Doc exists
t('BROWSER_ACCEPTANCE_ROUTE_MATRIX_V0.27.md exists', () =>
  fs.existsSync(path.join(BASE, 'docs/product/BROWSER_ACCEPTANCE_ROUTE_MATRIX_V0.27.md'))
);

const doc = fs.readFileSync(
  path.join(BASE, 'docs/product/BROWSER_ACCEPTANCE_ROUTE_MATRIX_V0.27.md'),
  'utf-8'
);

// 2. Doc covers all 18 routes
const ROUTES = [
  '/', '/agents', '/agents/senior-code-reviewer', '/submit', '/submit/upload',
  '/submit/success', '/admin', '/admin/submissions',
  '/checkout/senior-code-reviewer', '/checkout/senior-code-reviewer/success',
  '/account', '/account/reviews', '/developers/api-keys', '/developers/usage',
  '/developers/docs', '/docs', '/docs/faq', '/docs/ai-agent-instructions',
];
for (const route of ROUTES) {
  t(`doc covers route: ${route}`, () => doc.includes(route));
}

// 3. Mentions English regression
t('doc mentions English mode Chinese residue', () =>
  doc.includes('English') && doc.includes('Chinese residue')
);

// 4. Mentions submit button regression
t('doc mentions submit/upload button regression', () =>
  doc.includes('submitForReview') || doc.includes('startValidation')
);

// 5. Has Go/No-Go criteria
t('doc has Go/No-Go criteria', () =>
  doc.includes('Go Criteria') && doc.includes('No-Go Criteria')
);

// 6. No .env / dev.db / secrets in git staging
import { execSync } from 'child_process';
const stagedFiles = execSync('git diff --cached --name-only', { cwd: BASE }).toString().trim();
t('no .env staged for commit', () => !stagedFiles.includes('.env'));
t('no dev.db staged for commit', () => !stagedFiles.includes('dev.db'));
t('no .secrets staged for commit', () => !stagedFiles.includes('.secrets'));

console.log(`\n📊 Result: ${p} passed, ${f} failed (${p + f} total)\n`);
