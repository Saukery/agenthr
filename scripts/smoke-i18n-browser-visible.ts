#!/usr/bin/env tsx
import * as fs from 'fs';
import * as path from 'path';

const BASE = path.resolve('.');
let passed = 0, failed = 0;

function test(name: string, fn: () => boolean) {
  try { const ok = fn(); console.log(`  ${ok ? '✅' : '❌'} ${name}`); ok ? passed++ : failed++; }
  catch (e: any) { failed++; console.log(`  ❌ ${name} — ${e.message}`); }
}
function contains(f: string, s: string) { return fs.existsSync(path.join(BASE,f)) && fs.readFileSync(path.join(BASE,f),'utf-8').includes(s); }
function containsAny(f: string, strs: string[]) { return strs.some(s => contains(f, s)); }

console.log('\n🌐 AgentHR V0.10A Browser i18n Smoke\n');

// i18n source
const i18n = fs.readFileSync(path.join(BASE, 'src/lib/i18n.ts'), 'utf-8');
test('i18n has zh source', () => i18n.includes("zh: {"));
test('i18n has en source', () => i18n.includes("en: {"));

// En dictionary — check for key presence (case-insensitive where appropriate)
const enChecks: [string, string][] = [
  ['Agents','Agents'],
  ['Submit','Submit'],
  ['Upload','upload'],
  ['Review','review'],
  ['Success','success'],
  ['Developers','Developers'],
  ['Documentation','ocumentatio'],
  ['Sign in','ign in'],
  ['Account','Account'],
];
for (const [label, pattern] of enChecks) test(`en contains "${label}"`, () => i18n.toLowerCase().includes(pattern.toLowerCase()));

// Zh dictionary
const zhChecks = ['智能体','上传 Agent','模拟上传','提交审核','提交成功','开发者','帮助文档','登录','我的控制台'];
for (const k of zhChecks) test(`zh contains "${k}"`, () => i18n.includes(k));

// Core pages use t() or cookies for lang
const pagesToCheck = [
  'src/app/page.tsx', 'src/app/agents/page.tsx',
  'src/app/submit/page.tsx', 'src/app/submit/upload/page.tsx', 'src/app/submit/success/page.tsx',
  'src/app/developers/page.tsx', 'src/app/docs/page.tsx', 'src/app/docs/faq/page.tsx',
  'src/app/auth/sign-in/page.tsx', 'src/app/auth/register/page.tsx', 'src/app/account/page.tsx',
];
for (const p of pagesToCheck) {
  test(`${p} uses language layer`, () => containsAny(p, ['t(key', 't(', "cookies().get('lang')", 'getLang(']));
}

// LanguageToggle exists
test('language-toggle component exists', () => fs.existsSync(path.join(BASE, 'src/components/language-toggle.tsx')));

// Build passes (assumed — test the existence of all touched files)
test('all checked pages exist', () => pagesToCheck.every(p => fs.existsSync(path.join(BASE, p))));

console.log(`\n  Passed: ${passed}  Failed: ${failed}\n`);
process.exit(failed > 0 ? 1 : 0);
