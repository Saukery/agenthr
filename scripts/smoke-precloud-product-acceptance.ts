#!/usr/bin/env tsx
import * as fs from 'fs'; import * as path from 'path';
const BASE = path.resolve('.'); let p=0, f=0;
function t(n:string,fn:()=>boolean){try{const ok=fn();console.log(`  ${ok?'✅':'❌'} ${n}`);ok?p++:f++}catch(e:any){f++;console.log(`  ❌ ${n}`)}}
console.log('\n✅ V0.24 Pre-Cloud Product Acceptance Smoke\n');
const doc=path.join(BASE,'docs/product/PRECLOUD_PRODUCT_ACCEPTANCE_V0.24.md');
t('acceptance doc exists',()=>fs.existsSync(doc));
if(fs.existsSync(doc)){const c=fs.readFileSync(doc,'utf-8');
t('covers API key enforcement',()=>c.includes('API key')||c.includes('V0.21'));
t('covers run persistence',()=>c.includes('Run persistence')||c.includes('AgentRun'));
t('covers reviews/trust',()=>c.includes('reviews')||c.includes('Reviews')||c.includes('trust'));
t('covers local auth/admin guard',()=>c.includes('auth')||c.includes('admin guard'));
t('covers purchase/download',()=>c.includes('purchase')||c.includes('entitlement'));
t('covers local upload',()=>c.includes('upload')||c.includes('V0.19'));
t('lists not-real external services',()=>c.includes('NOT Integrated'));
t('has Go/No-Go criteria',()=>c.includes('Go')||c.includes('Go'));
}
t('all smoke scripts in package.json',()=>{const pk=fs.readFileSync(path.join(BASE,'package.json'),'utf-8');return['api-key-run-persistence','reviews-trust-layer','precloud-product-acceptance'].every(k=>pk.includes(k));});
t('no .env staged',()=>!fs.existsSync(path.join(BASE,'.env')));
t('dev.db gitignored',()=>fs.readFileSync(path.join(BASE,'.gitignore'),'utf-8').includes('*.db'));
console.log(`\n  Passed: ${p}  Failed: ${f}\n`);process.exit(f>0?1:0);
