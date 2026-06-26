#!/usr/bin/env tsx
import * as fs from 'fs'; import * as path from 'path';
const BASE=path.resolve('.');let p=0,f=0;
function t(n:string,fn:()=>boolean){try{const ok=fn();console.log(`  ${ok?'✅':'❌'} ${n}`);ok?p++:f++}catch(e:any){f++;console.log(`  ❌ ${n}`)}}
console.log('\n🔬 V0.25C Browser Acceptance Critical Smoke\n');
t('smoke:english-browser-visible script exists',()=>fs.existsSync(path.join(BASE,'scripts/smoke-english-browser-visible.ts')));
t('smoke:upload-browser-flow script exists',()=>fs.existsSync(path.join(BASE,'scripts/smoke-upload-browser-flow.ts')));
const pkg=fs.readFileSync(path.join(BASE,'package.json'),'utf-8');
t('package has smoke:english-browser-visible',()=>pkg.includes('smoke:english-browser-visible'));
t('package has smoke:upload-browser-flow',()=>pkg.includes('smoke:upload-browser-flow'));
t('package has smoke:browser-acceptance-critical',()=>pkg.includes('smoke:browser-acceptance-critical'));
// i18n en copy
const i18n=fs.readFileSync(path.join(BASE,'src/lib/i18n.ts'),'utf-8').toLowerCase();
const eTerms=['account','admin','api key','usage','mock','purchase','grant','review','trust','upload','submit','validation'];
for(const k of eTerms)t(`i18n en: "${k}"`,()=>i18n.includes(k));
// Upload page has both validation and submit
const up=fs.readFileSync(path.join(BASE,'src/app/submit/upload/page.tsx'),'utf-8');
t('upload page has startValidation',()=>up.includes('startValidation'));
t('upload page has submitForReview',()=>up.includes('submitForReview'));
t('upload page has submit review form',()=>up.includes('form'));
// Submit page has CTA to upload
const sub=fs.readFileSync(path.join(BASE,'src/app/submit/page.tsx'),'utf-8');
t('submit page links to /submit/upload',()=>sub.includes('/submit/upload'));
// Nav clean
const nav=fs.readFileSync(path.join(BASE,'src/components/site-nav.tsx'),'utf-8');
t('nav excludes /demo',()=>!nav.includes("/demo'")&&!nav.includes('/demo"'));
t('nav excludes Admin',()=>!nav.includes('ADMIN')&&!nav.includes('admin'));
// Homepage search
const hp=fs.readFileSync(path.join(BASE,'src/app/page.tsx'),'utf-8');
t('homepage has search',()=>hp.includes('AgentSearchBox')||hp.includes('action="/agents"'));
// Security
t('no .env',()=>!fs.existsSync(path.join(BASE,'.env')));
t('dev.db gitignored',()=>fs.readFileSync(path.join(BASE,'.gitignore'),'utf-8').includes('*.db'));
console.log(`\n  Passed: ${p}  Failed: ${f}\n`);process.exit(f>0?1:0);
