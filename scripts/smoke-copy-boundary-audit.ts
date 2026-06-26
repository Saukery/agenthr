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

console.log('\n🔬 V0.27 Copy & Boundary Audit Smoke\n');

// 1. Audit doc exists
t('COPY_AND_BOUNDARY_AUDIT_V0.27.md exists', () =>
  fs.existsSync(path.join(BASE, 'docs/product/COPY_AND_BOUNDARY_AUDIT_V0.27.md'))
);

const doc = fs.readFileSync(
  path.join(BASE, 'docs/product/COPY_AND_BOUNDARY_AUDIT_V0.27.md'),
  'utf-8'
);

// 2. Mentions English mode
t('audit doc mentions English mode', () =>
  doc.includes('English mode')
);

// 3. Mentions fake buttons
t('audit doc mentions fake buttons', () =>
  doc.includes('Fake Button') || doc.includes('fake button')
);

// 4. Mentions mock boundary
t('audit doc mentions mock boundary', () =>
  doc.includes('Mock Boundary') || doc.includes('mock boundary')
);

// 5. No href="#" in key pages
const KEY_PAGES = [
  'src/app/page.tsx',
  'src/app/agents/page.tsx',
  'src/app/submit/page.tsx',
  'src/app/submit/upload/page.tsx',
  'src/app/checkout/[agent]/page.tsx',
  'src/app/account/page.tsx',
  'src/app/developers/api-keys/page.tsx',
  'src/app/docs/page.tsx',
  'src/components/site-nav.tsx',
  'src/components/footer.tsx',
];
const HREF_PATTERN = /href="#"/;
for (const page of KEY_PAGES) {
  const fullPath = path.join(BASE, page);
  if (!fs.existsSync(fullPath)) {
    t(`${page}: no href="#" (file missing)`, () => true);
    continue;
  }
  const content = fs.readFileSync(fullPath, 'utf-8');
  const matches = content.match(HREF_PATTERN);
  t(`${page}: no href="#"`, () => !matches);
}

// 6. i18n en dict covers V0.25-26 terms
const i18nEn = fs.readFileSync(path.join(BASE, 'src/lib/i18n.ts'), 'utf-8');
const enSection = i18nEn.split("zh: {")[0];
const V02526_TERMS = [
  'home.preview', 'home.trust', 'agents.userSubmitted', 'agents.suites',
  'admin.submissionReview', 'account.reviews', 'dev.apiKeys', 'dev.usage',
  'faq.q1', 'faq.q20',
];
for (const term of V02526_TERMS) {
  t(`i18n en has: "${term}"`, () => enSection.includes(term));
}

// 7-8. No .env / dev.db in git staging
import { execSync } from 'child_process';
const stagedFiles = execSync('git diff --cached --name-only', { cwd: BASE }).toString().trim();
t('no .env staged for commit', () => !stagedFiles.includes('.env'));
t('no dev.db staged for commit', () => !stagedFiles.includes('dev.db'));

console.log(`\n📊 Result: ${p} passed, ${f} failed (${p + f} total)\n`);
