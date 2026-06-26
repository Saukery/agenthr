#!/usr/bin/env tsx
import * as fs from 'fs'; import * as path from 'path';
const BASE=path.resolve('.');let p=0,f=0;
function t(n:string,fn:()=>boolean){try{const ok=fn();console.log(`  ${ok?'✅':'❌'} ${n}`);ok?p++:f++}catch(e:any){f++;console.log(`  ❌ ${n}`)}}
console.log('\n🇬🇧 V0.25A English Browser-Visible Sweep Smoke\n');
// Check en dictionary has V0.17-24 product keys
const i18n=fs.readFileSync(path.join(BASE,'src/lib/i18n.ts'),'utf-8');
const enTerms=['Admin','API Keys','Usage','Mock','Purchase','Grant','Review','Trust','Upload','Submit','validation','Sign in','Register','Account'];
for(const k of enTerms)t(`en dict contains "${k}"`,()=>i18n.toLowerCase().includes(k.toLowerCase()));
// Check high-priority pages now use i18n
for(const pg of['admin/page','developers/api-keys/page','submit/page']){
  const fpath=path.join(BASE,'src/app',`${pg}.tsx`);
  if(fs.existsSync(fpath)){const c=fs.readFileSync(fpath,'utf-8');t(`${pg} uses cookies()`,()=>c.includes('cookies()'));t(`${pg} uses t(`,()=>c.includes('t('));}
}
t('no .env staged',()=>!fs.existsSync(path.join(BASE,'.env')));
t('dev.db gitignored',()=>fs.readFileSync(path.join(BASE,'.gitignore'),'utf-8').includes('*.db'));
console.log(`\n  Passed: ${p}  Failed: ${f}\n`);process.exit(f>0?1:0);
