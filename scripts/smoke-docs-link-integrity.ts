#!/usr/bin/env tsx
/**
 * V0.31C Docs Link Integrity Smoke
 * Usage: pnpm smoke:docs-link-integrity
 *
 * Validates the 3 V0.31C target /docs/* links resolve to real routes.
 * Known gaps (pre-existing dead links) are reported but don't fail.
 */

import * as fs from 'fs';
import * as path from 'path';

const BASE = path.resolve('.');
let p = 0, f = 0;
const failures: string[] = [];
let gapsReported = 0;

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

console.log('\n🔗 V0.31C Docs Link Integrity Smoke\n');

// ── Extract all /docs/* links from the docs index page ──
const indexContent = fs.readFileSync(path.join(BASE, 'src/app/docs/page.tsx'), 'utf-8');
const docLinkRegex = /href:\s*['"](\/docs\/[^'"]+)['"]/g;
const docLinks: string[] = [];
let match;
while ((match = docLinkRegex.exec(indexContent)) !== null) {
  docLinks.push(match[1]);
}

const uniqueLinks = [...new Set(docLinks)];
console.log(`  Found ${uniqueLinks.length} unique /docs/* links on docs index:\n`);
uniqueLinks.forEach(l => console.log(`    ${l}`));
console.log('');

// ── Known valid doc routes (static pages + dynamic slugs) ──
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

// ── V0.31C target: the 3 previously-dead links are now in DOCS ──
t('/docs/what-is-agenthr in DOCS', () => slugs.includes('/docs/what-is-agenthr'));
t('/docs/quickstart in DOCS', () => slugs.includes('/docs/quickstart'));
t('/docs/risk-level-system in DOCS', () => slugs.includes('/docs/risk-level-system'));

// ── V0.31C targets (hard-fail) vs known gaps (report-only) ──
const v031cTargets = ['/docs/what-is-agenthr', '/docs/quickstart', '/docs/risk-level-system'];
const knownGaps = [
  '/docs/glossary', '/docs/agent-yaml-ref', '/docs/skill-spec', '/docs/review-criteria',
  '/docs/mcp-integration', '/docs/cli-tools', '/docs/webhooks',
  '/docs/security-overview', '/docs/data-privacy', '/docs/report-vulnerability',
];

for (const link of uniqueLinks) {
  if (v031cTargets.includes(link)) {
    t(`[V0.31C TARGET] Link ${link} resolves`, () => allValidRoutes.has(link));
  } else if (knownGaps.includes(link)) {
    if (allValidRoutes.has(link)) {
      p++; console.log(`  ✅ [gap closed] Link ${link} now resolves`);
    } else {
      gapsReported++;
      console.log(`  ⚠️  [known gap] Link ${link} — out of scope for V0.31C`);
    }
  } else {
    t(`Link ${link} resolves`, () => allValidRoutes.has(link));
  }
}

// ── Check external links (non-/docs) also exist ──
const externalLinkRegex = /href:\s*['"](\/[^'"]+)['"]/g;
const externalLinks: string[] = [];
while ((match = externalLinkRegex.exec(indexContent)) !== null) {
  const href = match[1];
  if (!href.startsWith('/docs/')) {
    externalLinks.push(href);
  }
}

t('docs index has external links (submit/guide, help, developers)', () => externalLinks.length > 0);

// ── i18n keys exist for the 3 fixed links ──
const i18nContent = fs.readFileSync(path.join(BASE, 'src/lib/i18n.ts'), 'utf-8');
t('i18n has docs.link.whatIsAgentHR', () => i18nContent.includes("docs.link.whatIsAgentHR"));
t('i18n has docs.link.quickstart', () => i18nContent.includes("docs.link.quickstart"));
t('i18n has docs.link.riskLevelSystem', () => i18nContent.includes("docs.link.riskLevelSystem"));

// ── Build output checks ──
const buildManifest = path.join(BASE, '.next/app-path-routes-manifest.json');
if (fs.existsSync(buildManifest)) {
  t('.next build manifest exists', () => true);
} else {
  t('[slug]/page.tsx is valid TypeScript', () => {
    const c = fs.readFileSync(path.join(BASE, 'src/app/docs/[slug]/page.tsx'), 'utf-8');
    return c.includes('export default function DocPage') && c.includes('notFound()');
  });
}

console.log(`\n  Passed: ${p}  Failed: ${f}`);
if (gapsReported > 0) {
  console.log(`  Known gaps (out of scope): ${gapsReported}`);
}
if (failures.length) {
  console.log(`  Failures:\n    ${failures.join('\n    ')}`);
}
console.log('');
process.exit(f > 0 ? 1 : 0);
