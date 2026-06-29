#!/usr/bin/env tsx
/**
 * V0.31D Agent Detail CTA Smoke
 * Usage: pnpm smoke:agent-detail-ctas
 *
 * Verifies agent detail page has all 3 required CTAs with real links,
 * bilingual content, and mock runtime disclaimers.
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

console.log('\n🧪 V0.31D Agent Detail CTA Smoke\n');

const pagePath = path.join(BASE, 'src/app/agents/[slug]/page.tsx');
const content = fs.readFileSync(pagePath, 'utf-8');

// ── File existence ──
t('agent detail page exists', () => fs.existsSync(pagePath));

// ── CTA 1: Checkout ──
t('checkout CTA — Get This Agent text', () =>
  content.includes('获取此 Agent') && content.includes('Get This Agent'));
t('checkout CTA — real /checkout/ link', () =>
  content.includes('href={`/checkout/${slug}`}') || content.includes('href={`/checkout/${agent.slug}`}'));
t('checkout CTA — purchase description', () =>
  content.includes('购买或获取') || content.includes('Purchase or get access'));
t('checkout CTA — blocked state for R3/R4', () =>
  content.includes('暂不可购买') && content.includes('Not Available for Purchase'));
t('checkout CTA — no href="#" anywhere', () => {
  // Check that CTA areas don't have href="#"
  const ctaLines = content.split('\n').filter(l => l.includes('暂不可购买') || l.includes('获取此 Agent'));
  return !ctaLines.some(l => l.includes('href="#"'));
});

// ── CTA 2: Mock Run ──
t('mock run CTA — Try Mock Run text', () =>
  content.includes('试运行') && content.includes('Try Mock Run'));
t('mock run CTA — real /developers/docs link', () =>
  content.includes('href="/developers/docs"'));
t('mock run CTA — mock disclaimer present', () =>
  content.includes('不调用真实 LLM') && content.includes('No real LLM'));
t('mock run CTA — Mock Result preview', () =>
  content.includes('Mock Result') || content.includes('mock runtime response'));
t('mock run CTA — pre-cloud boundary text', () =>
  content.includes('Mock Runtime'));

// ── CTA 3: Reviews & Trust ──
t('reviews CTA — Reviews & Trust text', () =>
  content.includes('评价与信任') && content.includes('Reviews & Trust'));
t('reviews CTA — real /account/reviews link', () =>
  content.includes('href="/account/reviews"'));
t('reviews CTA — verified reviews description', () =>
  content.includes('真实评价') || content.includes('verified reviews'));

// ── Cross-cutting checks ──
t('all CTAs use real links (no href="#")', () => {
  // Find href attributes near CTA keywords
  const ctaSection = content.split('CTAs — Checkout')[1]?.split('grid grid-cols-2')[0] || '';
  return !ctaSection.includes('href="#"');
});
t('bilingual coverage — Chinese labels present', () =>
  content.includes('获取此 Agent') && content.includes('试运行') && content.includes('评价与信任'));
t('bilingual coverage — English labels present', () =>
  content.includes('Get This Agent') && content.includes('Try Mock Run') && content.includes('Reviews & Trust'));
t('CTAs work for all agents (dynamic slug, not hardcoded)', () =>
  content.includes('${slug}'));

// ── i18n keys ──
const i18nContent = fs.readFileSync(path.join(BASE, 'src/lib/i18n.ts'), 'utf-8');
t('i18n has agent.cta.checkout (en)', () => i18nContent.includes("'agent.cta.checkout':"));
t('i18n has agent.cta.mockRun (en)', () => i18nContent.includes("'agent.cta.mockRun':"));
t('i18n has agent.cta.reviews (en)', () => i18nContent.includes("'agent.cta.reviews':"));
t('i18n has agent.cta.checkout (zh)', () => i18nContent.includes('获取此 Agent'));
t('i18n has agent.cta.mockRun (zh)', () => i18nContent.includes('试运行'));
t('i18n has agent.cta.reviews (zh)', () => i18nContent.includes('评价与信任'));

console.log(`\n  Passed: ${p}  Failed: ${f}`);
if (failures.length) {
  console.log(`  Failures:\n    ${failures.join('\n    ')}`);
}
console.log('');
process.exit(f > 0 ? 1 : 0);
