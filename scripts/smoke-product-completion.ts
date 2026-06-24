#!/usr/bin/env tsx
import * as fs from 'fs';
import * as path from 'path';

const BASE = path.resolve('.');
let passed = 0, failed = 0;
function test(name: string, fn: () => boolean) {
  try { const ok = fn(); console.log(`  ${ok ? '✅' : '❌'} ${name}`); ok ? passed++ : failed++; }
  catch (e: any) { failed++; console.log(`  ❌ ${name} — ${e.message}`); }
}
function exists(f: string) { return fs.existsSync(path.join(BASE, f)); }
function contains(f: string, s: string) { return exists(f) && fs.readFileSync(path.join(BASE,f),'utf-8').includes(s); }

console.log('\n🚀 AgentHR V0.8 Product Completion Smoke\n');

// Auth & Account
test('auth/sign-in exists', () => exists('src/app/auth/sign-in/page.tsx'));
test('auth/register exists', () => exists('src/app/auth/register/page.tsx'));
test('account exists', () => exists('src/app/account/page.tsx'));
test('account/reviews exists', () => exists('src/app/account/reviews/page.tsx'));

// Submit flow
test('submit/guide exists', () => exists('src/app/submit/guide/page.tsx'));
test('submit/success exists', () => exists('src/app/submit/success/page.tsx'));

// Docs
test('docs page exists', () => exists('src/app/docs/page.tsx'));
test('docs/faq exists', () => exists('src/app/docs/faq/page.tsx'));
test('docs/ai-agent-instructions exists', () => exists('src/app/docs/ai-agent-instructions/page.tsx'));
test('help page exists', () => exists('src/app/help/page.tsx'));

// Search
test('agent-search lib exists', () => exists('src/lib/agent-search.ts'));
test('agent-search-box component exists', () => exists('src/components/agent/agent-search-box.tsx'));
test('agents page supports q search', () => contains('src/app/agents/page.tsx','searchAgents'));

// Constellation
test('constellation component exists', () => exists('src/components/marketing/agent-constellation.tsx'));
test('homepage uses constellation', () => contains('src/app/page.tsx', 'AgentConstellation') || contains('src/app/page.tsx', 'agent-constellation'));

// Nav
const nav = fs.readFileSync(path.join(BASE,'src/components/site-nav.tsx'),'utf-8');
test('nav has /submit', () => nav.includes('/submit'));
test('nav has /docs', () => nav.includes('/docs'));
test('nav no /demo', () => !nav.includes('/demo'));

// Security
test('no .env', () => !exists('.env'));
test('.env.example DO_NOT_COMMIT', () => contains('.env.example','DO_NOT_COMMIT'));

// AI instructions
test('ai instructions warns against secrets', () => contains('src/app/docs/ai-agent-instructions/page.tsx','禁止') || contains('src/app/docs/ai-agent-instructions/page.tsx','密钥') || contains('src/app/docs/ai-agent-instructions/page.tsx','凭证') || contains('src/app/docs/ai-agent-instructions/page.tsx','API'));

console.log(`\n  Passed: ${passed}  Failed: ${failed}\n`);
process.exit(failed > 0 ? 1 : 0);
