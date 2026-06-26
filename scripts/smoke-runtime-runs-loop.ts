#!/usr/bin/env tsx
/**
 * smoke-runtime-runs-loop.ts
 *
 * 8 smoke checks for Module 3: Runtime Runs Product Loop.
 *
 * Usage: tsx scripts/smoke-runtime-runs-loop.ts
 */

const checks: { name: string; pass: boolean; detail: string }[] = [];

function check(name: string, fn: () => boolean, detail: string) {
  try {
    const pass = fn();
    checks.push({ name, pass, detail });
  } catch (e: unknown) {
    checks.push({ name, pass: false, detail: `ERROR: ${e instanceof Error ? e.message : String(e)}` });
  }
}

// ---------------------------------------------------------------------------
// 1. demo-runs.ts exists
// ---------------------------------------------------------------------------
check(
  'demo-runs.ts exists',
  () => {
    const fs = require('fs');
    return fs.existsSync('src/lib/demo-runs.ts');
  },
  'File src/lib/demo-runs.ts should exist in the project'
);

// ---------------------------------------------------------------------------
// 2. agent detail page has mock run section
// ---------------------------------------------------------------------------
check(
  'agent detail page has mock run section',
  () => {
    const fs = require('fs');
    const content = fs.readFileSync('src/app/agents/[slug]/page.tsx', 'utf-8');
    return content.includes('Mock Run') && content.includes('试运行');
  },
  'src/app/agents/[slug]/page.tsx should contain a mock run section with "Mock Run" and "试运行"'
);

// ---------------------------------------------------------------------------
// 3. runs API exists
// ---------------------------------------------------------------------------
check(
  'runs API route exists',
  () => {
    const fs = require('fs');
    return fs.existsSync('src/app/api/v1/runs/[runId]/route.ts');
  },
  'File src/app/api/v1/runs/[runId]/route.ts should exist'
);

// ---------------------------------------------------------------------------
// 4. runs API imports DEMO_RUNS
// ---------------------------------------------------------------------------
check(
  'runs API imports DEMO_RUNS',
  () => {
    const fs = require('fs');
    const content = fs.readFileSync('src/app/api/v1/runs/[runId]/route.ts', 'utf-8');
    return content.includes('DEMO_RUNS');
  },
  'The runs API route should import DEMO_RUNS from demo-runs'
);

// ---------------------------------------------------------------------------
// 5. agent detail mentions mock runtime
// ---------------------------------------------------------------------------
check(
  'agent detail mentions mock runtime',
  () => {
    const fs = require('fs');
    const content = fs.readFileSync('src/app/agents/[slug]/page.tsx', 'utf-8');
    return content.includes('Mock Runtime') || content.includes('mock runtime');
  },
  'Agent detail page should mention that Mock Runtime is in use'
);

// ---------------------------------------------------------------------------
// 6. no real LLM provider key
// ---------------------------------------------------------------------------
check(
  'no real LLM provider key in source',
  () => {
    const fs = require('fs');
    const files = [
      'src/app/agents/[slug]/page.tsx',
      'src/app/api/v1/runs/[runId]/route.ts',
      'src/lib/demo-runs.ts',
    ];
    const secretPatterns = [
      /(openai|anthropic|claude|gemini|llama|cohere|mistral)[\s"':=]+sk-[A-Za-z0-9_-]{10,}/i,
      /\b(sk-[A-Za-z0-9_-]{20,})\b/,
    ];
    for (const file of files) {
      if (!fs.existsSync(file)) continue;
      const content = fs.readFileSync(file, 'utf-8');
      for (const pat of secretPatterns) {
        if (pat.test(content)) return false;
      }
    }
    return true;
  },
  'Source files should not contain real LLM provider API keys'
);

// ---------------------------------------------------------------------------
// 7. no secrets
// ---------------------------------------------------------------------------
check(
  'no secrets in source',
  () => {
    const fs = require('fs');
    const files = [
      'src/app/agents/[slug]/page.tsx',
      'src/app/api/v1/runs/[runId]/route.ts',
      'src/lib/demo-runs.ts',
    ];
    const secretPatterns = [
      /(api[_-]?key|apikey|secret|password|token|jwt|credential)[\s"':=]+[A-Za-z0-9_-]{16,}/i,
    ];
    for (const file of files) {
      if (!fs.existsSync(file)) continue;
      const content = fs.readFileSync(file, 'utf-8');
      for (const pat of secretPatterns) {
        if (pat.test(content)) return false;
      }
    }
    return true;
  },
  'Source files should not contain real secrets (API keys, passwords, tokens, JWTs)'
);

// ---------------------------------------------------------------------------
// 8. build files exist (basic existence check)
// ---------------------------------------------------------------------------
check(
  'build files exist (tsconfig, next.config)',
  () => {
    const fs = require('fs');
    return fs.existsSync('tsconfig.json') && fs.existsSync('next.config.js');
  },
  'tsconfig.json and next.config.js should exist for build'
);

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------
const passed = checks.filter((c) => c.pass).length;
const failed = checks.filter((c) => !c.pass).length;

console.log(`\n=== Smoke: Runtime Runs Product Loop ===`);
console.log(`Checks: ${passed} passed, ${failed} failed (${checks.length} total)\n`);

for (const c of checks) {
  const icon = c.pass ? 'PASS' : 'FAIL';
  const color = c.pass ? '\x1b[32m' : '\x1b[31m';
  console.log(`  ${color}${icon}\x1b[0m  ${c.name}`);
  console.log(`       ${c.detail}`);
}

if (failed > 0) {
  console.log(`\n\x1b[31mFAILED: ${failed} check(s) did not pass.\x1b[0m`);
  process.exit(1);
} else {
  console.log(`\n\x1b[32mAll checks passed.\x1b[0m`);
}
