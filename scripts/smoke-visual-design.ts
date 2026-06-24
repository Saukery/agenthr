#!/usr/bin/env tsx
import * as fs from 'fs';
import * as path from 'path';

const BASE = path.resolve('.');
let passed = 0, failed = 0;
function test(name: string, fn: () => boolean) {
  try { const ok = fn(); console.log(`  ${ok ? '✅' : '❌'} ${name}`); ok ? passed++ : failed++; }
  catch (e: any) { failed++; console.log(`  ❌ ${name} — ${e.message}`); }
}
function fileContains(file: string, str: string): boolean {
  if (!fs.existsSync(path.join(BASE, file))) return false;
  return fs.readFileSync(path.join(BASE, file), 'utf-8').includes(str);
}

console.log('\n🎨 AgentHR V0.7C Visual Design Smoke\n');

// Components
for (const c of ['section-header','premium-card','metric-pill']) test(`ui/${c}.tsx`, () => fs.existsSync(path.join(BASE, `src/components/ui/${c}.tsx`)));
for (const c of ['agent-market-card','agent-score-panel','agent-delivery-panel','agent-api-access','not-just-chatbot-panel','verified-reviews']) test(`agent/${c}.tsx`, () => fs.existsSync(path.join(BASE, `src/components/agent/${c}.tsx`)));
for (const c of ['hero-command-center','before-after-preview']) test(`marketing/${c}.tsx`, () => fs.existsSync(path.join(BASE, `src/components/marketing/${c}.tsx`)));

// Pages
test('homepage: 雇佣 AI 智能体', () => fileContains('src/app/page.tsx', '雇佣 AI 智能体'));
test('homepage: command center', () => fileContains('src/app/page.tsx', 'command-panel'));
test('agents page: 智能体市场', () => fileContains('src/app/agents/page.tsx', '智能体市场'));
test('agents page: 平台评分 or agent-market-card', () => fileContains('src/app/agents/page.tsx', '平台评分') || fileContains('src/app/agents/page.tsx', 'agent-market-card'));
test('detail: API 调用', () => fileContains('src/app/agents/[slug]/page.tsx', 'API 调用') || fileContains('src/app/agents/[slug]/page.tsx', 'api-access'));
test('detail: 为什么不是普通 GPT', () => fileContains('src/app/agents/[slug]/page.tsx', '为什么不是普通 GPT') || fileContains('src/app/agents/[slug]/page.tsx', 'not-just-chatbot'));
test('detail: 已验证用户评价', () => fileContains('src/app/agents/[slug]/page.tsx', '已验证用户评价') || fileContains('src/app/agents/[slug]/page.tsx', 'verified-review'));

// CSS
test('globals.css: premium-card', () => fileContains('src/app/globals.css', 'premium-card'));
test('globals.css: command-panel', () => fileContains('src/app/globals.css', 'command-panel'));

// Nav
test('nav: no Demo in ITEMS', () => !fs.readFileSync(path.join(BASE, 'src/components/site-nav.tsx'), 'utf-8').includes("'/demo'"));

// Security
test('no .env', () => !fs.existsSync(path.join(BASE, '.env')));

console.log(`\n  Passed: ${passed}  Failed: ${failed}\n`);
process.exit(failed > 0 ? 1 : 0);
