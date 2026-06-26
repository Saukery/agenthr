#!/usr/bin/env tsx
import * as fs from 'fs'; import * as path from 'path';
const BASE=path.resolve('.');let p=0,f=0;
function t(n:string,fn:()=>boolean){try{const ok=fn();console.log(`  ${ok?'✅':'❌'} ${n}`);ok?p++:f++}catch(e:any){f++;console.log(`  ❌ ${n}`)}}
console.log('\n📤 V0.25B Upload Browser Flow Smoke\n');
const up=fs.existsSync(path.join(BASE,'src/app/submit/upload/page.tsx'))?fs.readFileSync(path.join(BASE,'src/app/submit/upload/page.tsx'),'utf-8'):'';
t('upload page has startValidation',()=>up.includes('startValidation'));
t('upload page has submitReview',()=>up.includes('submitReview'));
t('upload page has submitForReview import',()=>up.includes('submitForReview'));
t('upload page validates with resolveSamplePath',()=>up.includes('resolveSamplePath'));
const ac=fs.existsSync(path.join(BASE,'src/app/submit/upload/actions.ts'))?fs.readFileSync(path.join(BASE,'src/app/submit/upload/actions.ts'),'utf-8'):'';
t('submitForReview redirects to /submit/success',()=>ac.includes('/submit/success'));
t('submitForReview upserts creator',()=>ac.includes('upsert')||ac.includes('agenthr-demo'));
const sub=fs.existsSync(path.join(BASE,'src/app/submit/page.tsx'))?fs.readFileSync(path.join(BASE,'src/app/submit/page.tsx'),'utf-8'):'';
t('/submit has CTA to /submit/upload',()=>sub.includes('/submit/upload'));
t('no .env staged',()=>!fs.existsSync(path.join(BASE,'.env')));
console.log(`\n  Passed: ${p}  Failed: ${f}\n`);process.exit(f>0?1:0);
