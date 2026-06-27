#!/usr/bin/env tsx
import * as fs from 'fs'; import * as path from 'path';
const BASE = path.resolve('.'); let p=0, f=0;
function t(n:string,fn:()=>boolean){try{const ok=fn();console.log(`  ${ok?'✅':'❌'} ${n}`);ok?p++:f++}catch(e:any){f++;console.log(`  ❌ ${n}`)}}
console.log('\n🔑 V0.31B API Key & Run Persistence Smoke\n');
const s=fs.readFileSync(path.join(BASE,'prisma/schema.prisma'),'utf-8');
t('ApiKeyMock model',()=>s.includes('model ApiKeyMock'));
t('AgentRun model',()=>s.includes('model AgentRun'));
t('UsageLog model',()=>s.includes('model UsageLog'));
t('api-key-auth.ts exists',()=>fs.existsSync(path.join(BASE,'src/lib/api-key-auth.ts')));
const ak=fs.existsSync(path.join(BASE,'src/lib/api-key-auth.ts'))?fs.readFileSync(path.join(BASE,'src/lib/api-key-auth.ts'),'utf-8'):'';
t('hashApiKey exists',()=>ak.includes('hashApiKey'));
t('generateApiKey exists',()=>ak.includes('generateApiKey'));
t('DEMO_RUNTIME_KEY exported',()=>ak.includes('DEMO_RUNTIME_KEY'));
t('DEMO_RUNTIME_KEY value',()=>ak.includes("'aghr_mock_demo_key'"));
t('runs API validates auth',()=>{const c=fs.readFileSync(path.join(BASE,'src/app/api/v1/agents/[slug]/runs/route.ts'),'utf-8');return c.includes('validateApiKey');});
t('runs API creates AgentRun',()=>{const c=fs.readFileSync(path.join(BASE,'src/app/api/v1/agents/[slug]/runs/route.ts'),'utf-8');return c.includes('agentRun.create');});
t('runs API creates UsageLog',()=>{const c=fs.readFileSync(path.join(BASE,'src/app/api/v1/agents/[slug]/runs/route.ts'),'utf-8');return c.includes('usageLog.create');});
t('no .env staged',()=>!fs.existsSync(path.join(BASE,'.env')));
t('dev.db gitignored',()=>fs.readFileSync(path.join(BASE,'.gitignore'),'utf-8').includes('*.db'));
console.log(`\n  Passed: ${p}  Failed: ${f}\n`);process.exit(f>0?1:0);
