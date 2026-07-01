#!/usr/bin/env tsx
/**
 * V0.32 Docs Link Integrity Smoke
 * Usage: pnpm smoke:docs-link-integrity
 *
 * Verifies ALL 17 /docs/* links on docs index resolve to real routes.
 * Zero known gaps — all pages must be complete.
 */

import * as fs from 'fs';
import * as path from 'path';

const BASE = path.resolve('.');
let p = 0, f = 0;
const failures: string[] = [];

function t(name: string, fn: () => boolean) {
  try {
    const ok = fn();
    if (ok) { p++; console.log(`  ✅ ${name}`); }
    else { f++; failures.push(name); console.log(`  ❌ ${name}`); }
  } catch (e: any) {
    f++; failures.push(name);
    console.log(`  ❌ ${name} — ${e.message || e}`);
  }
}

console.log('\n🔗 V0.32 Docs Link Integrity Smoke\n');

// ── Extract all /docs/* links from the docs index page ──
const indexContent = fs.readFileSync(path.join(BASE, 'src/app/docs/page.tsx'), 'utf-8');
const docLinkRegex = /href:\s*['"](\/docs\/[^'"]+)['"]/g;
const docLinks: string[] = [];
let match;
while ((match = docLinkRegex.exec(indexContent)) !== null) {
  docLinks.push(match[1]);
}

const uniqueLinks = [...new Set(docLinks)].sort();
console.log(`  Found ${uniqueLinks.length} unique /docs/* links on docs index:\n`);
uniqueLinks.forEach(l => console.log(`    ${l}`));
console.log('');

// ── Known valid doc routes ──
const staticPages = ['/docs/faq', '/docs/ai-agent-instructions'];

const slugContent = fs.readFileSync(path.join(BASE, 'src/app/docs/[slug]/page.tsx'), 'utf-8');
const slugRegex = /\s+'([^']+)':\s*\{/g;
const slugs: string[] = [];
while ((match = slugRegex.exec(slugContent)) !== null) {
  slugs.push(`/docs/${match[1]}`);
}

const allValidRoutes = new Set([...staticPages, ...slugs]);

t('[slug]/page.tsx exists', () => fs.existsSync(path.join(BASE, 'src/app/docs/[slug]/page.tsx')));
t('docs index page exists', () => fs.existsSync(path.join(BASE, 'src/app/docs/page.tsx')));

// ── Verify ALL links resolve (zero gaps) ──
for (const link of uniqueLinks) {
  t(`Link ${link} resolves`, () => allValidRoutes.has(link));
}

// ── No href="#" anywhere in docs links ──
t('no href="#" in docs links', () => {
  const hrefHashRegex = /href:\s*['"]\/docs\/[^'"]*#["']/;
  return !hrefHashRegex.test(indexContent);
});

// ── External links ──
const externalLinkRegex = /href:\s*['"](\/[^'"]+)['"]/g;
const externalLinks: string[] = [];
while ((match = externalLinkRegex.exec(indexContent)) !== null) {
  const href = match[1];
  if (!href.startsWith('/docs/')) {
    externalLinks.push(href);
  }
}
t('docs index has external links', () => externalLinks.length > 0);

// ── i18n keys exist for docs links ──
const i18nContent = fs.readFileSync(path.join(BASE, 'src/lib/i18n.ts'), 'utf-8');
t('i18n has docs.link.whatIsAgentHR', () => i18nContent.includes("docs.link.whatIsAgentHR"));
t('i18n has docs.link.quickstart', () => i18nContent.includes("docs.link.quickstart"));
t('i18n has docs.link.riskLevelSystem', () => i18nContent.includes("docs.link.riskLevelSystem"));

// ── Env / DB checks ──
t('no .env staged', () => !fs.existsSync(path.join(BASE, '.env')));
t('dev.db gitignored', () => fs.readFileSync(path.join(BASE, '.gitignore'), 'utf-8').includes('*.db'));

// ── Build output ──
const buildManifest = path.join(BASE, '.next/app-path-routes-manifest.json');
if (fs.existsSync(buildManifest)) {
  t('.next build manifest exists', () => true);
}

console.log(`\n  Passed: ${p}  Failed: ${f}`);
if (failures.length) {
  console.log(`  Failures:\n    ${failures.join('\n    ')}`);
}
console.log('');
process.exit(f > 0 ? 1 : 0);
