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

console.log('\n🏪 AgentHR V0.7B.3 Marketplace UX Smoke\n');

// Nav
const navCode = fs.readFileSync(path.join(BASE, 'src/components/site-nav.tsx'), 'utf-8');
test('nav no /demo', () => !navCode.includes("'/demo'"));
test('nav no ADMIN', () => !navCode.includes('ADMIN_ITEMS'));
test('nav has /agents', () => navCode.includes("'/agents'"));
test('nav has /pricing', () => navCode.includes("'/pricing'"));

// Grep pages for hardcoded English (visible text, not code)
let grepResult = '';
try { grepResult = execSync(
  `grep -Rn "Ready-to-Deploy Agents\\|Developer Platform\\|Agent Directory\\|Mock Only\\|Agent-to-Agent Runtime\\|Industry Verticals\\|Sales & Support\\|Docs & Business\\|Content & E-commerce" ${BASE}/src/app --line-number`,
  { encoding: 'utf-8' }
).trim(); } catch { grepResult = ''; }

// Allow: code comments (//), type names (interface/type/export), i18n en entries, import paths
const falsePositives = grepResult.split('\n').filter(l =>
  l && !l.includes('//') && !l.includes('{/*') && !l.includes('interface') && !l.includes('type ') && !l.includes('export') && !l.includes('i18n') && !l.includes('PricingTier') && !l.includes('PricingPage')
);
test('no visible English hardcodes in pages', () => falsePositives.length === 0);
if (falsePositives.length > 0) {
  console.log(`    Found: ${falsePositives.join('\n    ')}`);
}

// Ratings
test('agent-ratings.ts exists', () => fs.existsSync(path.join(BASE, 'src/lib/agent-ratings.ts')));
const ratingsCode = fs.readFileSync(path.join(BASE, 'src/lib/agent-ratings.ts'), 'utf-8');
test('ratings cover workorder', () => ratingsCode.includes("claude-code-workorder-reviewer"));
test('ratings cover all ready agents', () => {
  const slugs = ['contract-risk-summarizer','meeting-notes-action-agent','quote-comparison-agent','xiaohongshu-content-planner','sales-followup-agent','customer-ticket-router','construction-claim-reviewer'];
  return slugs.every(s => ratingsCode.includes(s));
});

// Catalog
const catCode = fs.readFileSync(path.join(BASE, 'src/lib/agent-catalog.ts'), 'utf-8');
test('catalog has deliveryMethods', () => catCode.includes('deliveryMethods'));
test('catalog has notJustChatbotZh', () => catCode.includes('notJustChatbotZh'));
test('catalog has apiEndpoint', () => catCode.includes('apiEndpoint'));

// Categories
const catLabel = fs.readFileSync(path.join(BASE, 'src/lib/agent-categories.ts'), 'utf-8');
test('zh: AI 工作流', () => catLabel.includes('AI 工作流'));
test('zh: 行业方案', () => catLabel.includes('行业方案'));

// Security
test('no .env', () => !fs.existsSync(path.join(BASE, '.env')));
test('.env.example DO_NOT_COMMIT', () => fs.readFileSync(path.join(BASE,'.env.example'),'utf-8').includes('DO_NOT_COMMIT'));

console.log(`\n  Passed: ${passed}  Failed: ${failed}\n`);
process.exit(failed > 0 ? 1 : 0);
