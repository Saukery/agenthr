#!/usr/bin/env tsx
import * as fs from 'fs'; import * as path from 'path';
const BASE=path.resolve('.');let p=0,f=0;
function t(n:string,fn:()=>boolean){try{const ok=fn();console.log(`  ${ok?'✅':'❌'} ${n}`);ok?p++:f++}catch(e:any){f++;console.log(`  ❌ ${n}`)}}
console.log('\n🛠️ V0.26 Pre-Cloud UX Hardening Smoke\n');
// Empty states / CTAs
const acct=fs.readFileSync(path.join(BASE,'src/app/account/page.tsx'),'utf-8');
t('account has CTAs',()=>acct.includes('/submit')||acct.includes('/dashboard')||acct.includes('/account'));
const ar=fs.existsSync(path.join(BASE,'src/app/account/reviews/page.tsx'))?fs.readFileSync(path.join(BASE,'src/app/account/reviews/page.tsx'),'utf-8'):'';
t('account reviews exists',()=>fs.existsSync(path.join(BASE,'src/app/account/reviews/page.tsx')));
const du=fs.existsSync(path.join(BASE,'src/app/developers/usage/page.tsx'))?fs.readFileSync(path.join(BASE,'src/app/developers/usage/page.tsx'),'utf-8'):'';
t('developers/usage exists',()=>fs.existsSync(path.join(BASE,'src/app/developers/usage/page.tsx')));
const as=fs.readFileSync(path.join(BASE,'src/app/admin/submissions/page.tsx'),'utf-8');
t('admin submissions has list/table',()=>as.includes('prisma')||as.includes('submission')||as.includes('findMany'));
// CTA continuity
const cs=fs.existsSync(path.join(BASE,'src/app/checkout/[agent]/success/page.tsx'))?fs.readFileSync(path.join(BASE,'src/app/checkout/[agent]/success/page.tsx'),'utf-8'):'';
if(cs)t('checkout success links',()=>cs.includes('/dashboard')||cs.includes('/account'));
const ss=fs.readFileSync(path.join(BASE,'src/app/submit/success/page.tsx'),'utf-8');
t('submit success links',()=>ss.includes('/admin')||ss.includes('/agents')||ss.includes('/submit'));
const ad=fs.readFileSync(path.join(BASE,'src/app/agents/[slug]/page.tsx'),'utf-8');
t('agent detail has CTAs',()=>ad.includes('/checkout')||ad.includes('/developers')||ad.includes('Mock Run'));
// Admin protected
const adm=fs.readFileSync(path.join(BASE,'src/app/admin/page.tsx'),'utf-8');
t('admin has protected check',()=>adm.includes('AGENTHR_DEMO_ADMIN')||adm.includes('adminAccess')||adm.includes('role'));
// Demo boundary
const boundaryFiles=['src/components/demo-only-banner.tsx','src/app/admin/page.tsx','src/components/admin-demo-warning.tsx'];
for(const bf of boundaryFiles)if(fs.existsSync(path.join(BASE,bf))){const c=fs.readFileSync(path.join(BASE,bf),'utf-8');t(`boundary: ${bf}`,()=>c.includes('mock')||c.includes('demo')||c.includes('Demo')||c.includes('pre-cloud'));}
// No fake href="#"
for(const pg of['account/page','agents/[slug]/page','admin/page','submit/page']){const fp=path.join(BASE,'src/app',`${pg}.tsx`);if(fs.existsSync(fp)){const c=fs.readFileSync(fp,'utf-8');t(`no fake href="#" in ${pg}`,()=>!c.includes('href="#"'));}}
// Security
t('no .env',()=>!fs.existsSync(path.join(BASE,'.env')));
t('dev.db gitignored',()=>fs.readFileSync(path.join(BASE,'.gitignore'),'utf-8').includes('*.db'));
console.log(`\n  Passed: ${p}  Failed: ${f}\n`);process.exit(f>0?1:0);
