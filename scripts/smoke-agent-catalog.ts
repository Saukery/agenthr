#!/usr/bin/env tsx
import { getAllCatalogAgents, getCatalogAgent } from '../src/lib/agent-catalog';
import { getAgentRating } from '../src/lib/agent-ratings';
import * as fs from 'fs';
import * as path from 'path';

const BASE = path.resolve('.');
let passed = 0, failed = 0;
function test(name: string, fn: () => boolean) {
  try { const ok = fn(); console.log(`  ${ok ? '✅' : '❌'} ${name}`); ok ? passed++ : failed++; }
  catch (e: any) { failed++; console.log(`  ❌ ${name} — ${e.message}`); }
}

console.log('\n📦 AgentHR V0.7B.3 Agent Catalog Smoke\n');

const agents = getAllCatalogAgents();
test('catalog has >=8 agents', () => agents.length >= 8);

const slugs = ['claude-code-workorder-reviewer','construction-claim-reviewer','contract-risk-summarizer',
  'meeting-notes-action-agent','xiaohongshu-content-planner','sales-followup-agent','customer-ticket-router','quote-comparison-agent'];
for (const s of slugs) test(`catalog has ${s}`, () => !!getCatalogAgent(s));

const ready = agents.filter(a => a.status === 'ready');
test('>=7 ready agents', () => ready.length >= 7);

for (const a of ready) {
  test(`${a.slug}: deliveryMethods >=2`, () => a.deliveryMethods.length >= 2);
  test(`${a.slug}: has apiEndpoint`, () => a.apiEndpoint.length > 0);
  test(`${a.slug}: not just claude-code`, () => {
    const labels = a.deliveryMethods.map(d => d.labelEn).join(',');
    return labels.includes('API') || labels.includes('Download') || labels.includes('Web') || labels.includes('Upload');
  });
  test(`${a.slug}: notJustChatbotZh`, () => a.notJustChatbotZh.length > 20);
  test(`${a.slug}: has rating`, () => !!getAgentRating(a.slug));
}

const navCode = fs.readFileSync(path.join(BASE, 'src/components/site-nav.tsx'), 'utf-8');
test('nav no /demo', () => !navCode.includes("'/demo'"));
test('nav no ADMIN', () => !navCode.includes('ADMIN_ITEMS'));

const catCode = fs.readFileSync(path.join(BASE, 'src/lib/agent-categories.ts'), 'utf-8');
test('zh: AI 工作流', () => catCode.includes('AI 工作流'));
test('zh: 行业方案', () => catCode.includes('行业方案'));

test('no .env', () => !fs.existsSync(path.join(BASE, '.env')));

console.log(`\n  Passed: ${passed}  Failed: ${failed}\n`);
process.exit(failed > 0 ? 1 : 0);
