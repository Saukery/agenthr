#!/usr/bin/env tsx
import * as fs from 'fs';
import * as path from 'path';
const BASE = path.resolve('.');
let p = 0, f = 0;
function t(n: string, fn: () => boolean) { try { const ok = fn(); console.log(`  ${ok?'✅':'❌'} ${n}`); ok?p++:f++; } catch(e:any) { f++; console.log(`  ❌ ${n} — ${e.message}`); } }

console.log('\n🔐 V0.20 Local Auth Smoke\n');
const s = fs.readFileSync(path.join(BASE,'prisma/schema.prisma'),'utf-8');
t('User model in schema', () => s.includes('model User'));
t('Session model in schema', () => s.includes('model Session'));
t('local-auth.ts exists', () => fs.existsSync(path.join(BASE,'src/lib/local-auth.ts')));
const la = fs.existsSync(path.join(BASE,'src/lib/local-auth.ts')) ? fs.readFileSync(path.join(BASE,'src/lib/local-auth.ts'),'utf-8') : '';
t('hashPassword uses pbkdf2', () => la.includes('pbkdf2'));
t('verifyPassword exists', () => la.includes('verifyPassword'));
t('auth-session.ts exists', () => fs.existsSync(path.join(BASE,'src/lib/auth-session.ts')));
const ase = fs.existsSync(path.join(BASE,'src/lib/auth-session.ts')) ? fs.readFileSync(path.join(BASE,'src/lib/auth-session.ts'),'utf-8') : '';
t('getCurrentUser exists', () => ase.includes('getCurrentUser'));
t('admin-guard.ts exists', () => fs.existsSync(path.join(BASE,'src/lib/admin-guard.ts')));
t('register actions exist', () => fs.existsSync(path.join(BASE,'src/app/auth/register/actions.ts')));
t('sign-in actions exist', () => fs.existsSync(path.join(BASE,'src/app/auth/sign-in/actions.ts')));
t('sign-out route exists', () => fs.existsSync(path.join(BASE,'src/app/auth/sign-out/route.ts')));
t('admin page uses guard', () => {
  const c = fs.readFileSync(path.join(BASE,'src/app/admin/page.tsx'),'utf-8');
  return c.includes('AGENTHR_DEMO_ADMIN') || c.includes('adminAccess');
});
t('.env.example has AGENTHR_DEMO_ADMIN', () => fs.readFileSync(path.join(BASE,'.env.example'),'utf-8').includes('AGENTHR_DEMO_ADMIN'));
t('no .env staged', () => !fs.existsSync(path.join(BASE,'.env')));
t('dev.db gitignored', () => fs.readFileSync(path.join(BASE,'.gitignore'),'utf-8').includes('*.db'));

console.log(`\n  Passed: ${p}  Failed: ${f}\n`);
process.exit(f > 0 ? 1 : 0);
