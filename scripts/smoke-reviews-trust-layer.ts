#!/usr/bin/env tsx
import * as fs from 'fs'; import * as path from 'path';
const BASE = path.resolve('.'); let p=0, f=0;
function t(n:string,fn:()=>boolean){try{const ok=fn();console.log(`  ${ok?'✅':'❌'} ${n}`);ok?p++:f++}catch(e:any){f++;console.log(`  ❌ ${n}`)}}
console.log('\n⭐ V0.22 Reviews & Trust Smoke\n');
const s=fs.readFileSync(path.join(BASE,'prisma/schema.prisma'),'utf-8');
t('Review model exists',()=>s.includes('model Review'));
t('TrustMetric model exists',()=>s.includes('model TrustMetric'));
t('reviews helper exists',()=>fs.existsSync(path.join(BASE,'src/lib/reviews.ts')));
const rv=fs.existsSync(path.join(BASE,'src/lib/reviews.ts'))?fs.readFileSync(path.join(BASE,'src/lib/reviews.ts'),'utf-8'):'';
t('reviews helper has createReview',()=>rv.includes('createReview'));
t('reviews helper has canReviewAgent',()=>rv.includes('canReviewAgent'));
t('reviews helper has calculateTrustMetric',()=>rv.includes('calculateTrustMetric'));
t('account reviews page exists',()=>fs.existsSync(path.join(BASE,'src/app/account/reviews/page.tsx')));
t('agent detail page exists',()=>fs.existsSync(path.join(BASE,'src/app/agents/[slug]/page.tsx')));
t('no .env staged',()=>!fs.existsSync(path.join(BASE,'.env')));
t('dev.db gitignored',()=>fs.readFileSync(path.join(BASE,'.gitignore'),'utf-8').includes('*.db'));
console.log(`\n  Passed: ${p}  Failed: ${f}\n`);process.exit(f>0?1:0);
