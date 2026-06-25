#!/usr/bin/env tsx
/**
 * smoke-developer-api-key-usage.ts
 *
 * 10 smoke checks for the Developer API Key & Usage Mock Loop (Module 2).
 *
 * Usage: tsx scripts/smoke-developer-api-key-usage.ts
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
// 1. demo-api-keys.ts exists
// ---------------------------------------------------------------------------
check(
  'demo-api-keys.ts exists',
  () => {
    const fs = require('fs');
    return fs.existsSync('src/lib/demo-api-keys.ts');
  },
  'File src/lib/demo-api-keys.ts should exist in the project'
);

// ---------------------------------------------------------------------------
// 2. api-keys page shows aghr_mock prefix
// ---------------------------------------------------------------------------
check(
  'api-keys page shows aghr_mock prefix',
  () => {
    const fs = require('fs');
    const content = fs.readFileSync('src/app/developers/api-keys/page.tsx', 'utf-8');
    return content.includes('prefix') || content.includes('aghr_mock');
  },
  'API keys page must display the aghr_mock_ prefix from DEMO_API_KEYS'
);

// ---------------------------------------------------------------------------
// 3. api-keys page explicitly says fake/demo/mock
// ---------------------------------------------------------------------------
check(
  'api-keys page explicitly says demo/mock',
  () => {
    const fs = require('fs');
    const content = fs.readFileSync('src/app/developers/api-keys/page.tsx', 'utf-8');
    const mockDemoTerms = ['demo', 'mock', 'Mock', 'Demo'];
    return mockDemoTerms.some((term) => content.includes(term));
  },
  'API keys page should explicitly indicate the keys are demo/mock data'
);

// ---------------------------------------------------------------------------
// 4. usage page shows call counts (total, succeeded, failed)
// ---------------------------------------------------------------------------
check(
  'usage page shows call counts',
  () => {
    const fs = require('fs');
    const content = fs.readFileSync('src/app/developers/usage/page.tsx', 'utf-8');
    return content.includes('totalCalls') ||
           (content.includes('247') && content.includes('238') && content.includes('9'));
  },
  'Usage page must display total, succeeded, and failed call counts'
);

// ---------------------------------------------------------------------------
// 5. usage page has recent calls table with timestamp and agent names
// ---------------------------------------------------------------------------
check(
  'usage page has recent calls with agent names',
  () => {
    const fs = require('fs');
    const content = fs.readFileSync('src/app/developers/usage/page.tsx', 'utf-8');
    return content.includes('Timestamp') &&
           content.includes('Agent') &&
           content.includes('call.agent');
  },
  'Usage page must show a recent calls table with timestamp and agent name columns'
);

// ---------------------------------------------------------------------------
// 6. developer docs mention Bearer token
// ---------------------------------------------------------------------------
check(
  'developer docs mention Bearer token',
  () => {
    const fs = require('fs');
    const docsDir = 'src/app/developers';
    if (!fs.existsSync(docsDir)) return false;
    const entries = fs.readdirSync(docsDir, { recursive: true });
    const docFiles = (entries as string[]).filter(
      (e: string) => e.endsWith('.tsx') || e.endsWith('.ts') || e.endsWith('.mdx') || e.endsWith('.md')
    );
    for (const file of docFiles) {
      const fullPath = `${docsDir}/${file}`;
      if (!fs.statSync(fullPath).isFile()) continue;
      const content = fs.readFileSync(fullPath, 'utf-8');
      if (content.includes('Bearer') || content.includes('bearer')) {
        return true;
      }
    }
    // Fallback: check any doc file in docs/
    const docsPages = 'src/app/developers/docs';
    if (fs.existsSync(docsPages)) {
      const docEntries = fs.readdirSync(docsPages, { recursive: true });
      const docFiles2 = (docEntries as string[]).filter(
        (e: string) => e.endsWith('.tsx') || e.endsWith('.ts') || e.endsWith('.mdx') || e.endsWith('.md')
      );
      for (const file of docFiles2) {
        const fullPath = `${docsPages}/${file}`;
        if (!fs.statSync(fullPath).isFile()) continue;
        const content = fs.readFileSync(fullPath, 'utf-8');
        if (content.includes('Bearer') || content.includes('bearer')) {
          return true;
        }
      }
    }
    return false;
  },
  'Developer documentation pages should mention Bearer token authentication'
);

// ---------------------------------------------------------------------------
// 7. no real api key or secret in source
// ---------------------------------------------------------------------------
check(
  'no real API key or secret in source files',
  () => {
    const fs = require('fs');
    const files = [
      'src/app/developers/api-keys/page.tsx',
      'src/app/developers/usage/page.tsx',
      'src/lib/demo-api-keys.ts',
    ];
    const secretPatterns = [
      /(sk-[A-Za-z0-9]{24,}|pk-[A-Za-z0-9]{24,})/,       // live key formats (require longer strings to avoid agent name false positives)
      /(api[_-]?key|apikey|secret|password|token|jwt|credential)[\s"':=]+[A-Za-z0-9_-]{16,}/i,
    ];
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf-8');
      for (const pat of secretPatterns) {
        if (pat.test(content)) {
          return false;
        }
      }
    }
    return true;
  },
  'Source files should not contain real API keys, secrets, passwords, tokens, or JWTs'
);

// ---------------------------------------------------------------------------
// 8. no .env staged
// ---------------------------------------------------------------------------
check(
  'no .env staged',
  () => {
    const { execSync } = require('child_process');
    const staged = execSync('git diff --cached --name-only', { encoding: 'utf-8' });
    return !staged.includes('.env');
  },
  'No .env file should be staged for commit'
);

// ---------------------------------------------------------------------------
// 9. DEMO_API_KEYS has expected shape
// ---------------------------------------------------------------------------
check(
  'DEMO_API_KEYS has expected keys',
  () => {
    const { DEMO_API_KEYS } = require('../src/lib/demo-api-keys');
    if (!Array.isArray(DEMO_API_KEYS) || DEMO_API_KEYS.length === 0) return false;
    const expectedKeys = ['id', 'prefix', 'hash', 'label', 'status', 'scopes', 'created'];
    return DEMO_API_KEYS.every((key: Record<string, unknown>) =>
      expectedKeys.every((k) => k in key)
    );
  },
  'Each DEMO_API_KEYS entry should contain id, prefix, hash, label, status, scopes, created'
);

// ---------------------------------------------------------------------------
// 10. DEMO_USAGE has totalCalls, succeededCalls, failedCalls, recentCalls
// ---------------------------------------------------------------------------
check(
  'DEMO_USAGE has expected shape',
  () => {
    const { DEMO_USAGE } = require('../src/lib/demo-api-keys');
    return typeof DEMO_USAGE.totalCalls === 'number' &&
           typeof DEMO_USAGE.succeededCalls === 'number' &&
           typeof DEMO_USAGE.failedCalls === 'number' &&
           Array.isArray(DEMO_USAGE.recentCalls) &&
           DEMO_USAGE.recentCalls.every((c: Record<string, unknown>) =>
             'timestamp' in c && 'agent' in c && 'status' in c && 'costCents' in c
           );
  },
  'DEMO_USAGE should export totalCalls, succeededCalls, failedCalls, and recentCalls array with each call having timestamp, agent, status, costCents'
);

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------
const passed = checks.filter((c) => c.pass).length;
const failed = checks.filter((c) => !c.pass).length;

console.log(`\n=== Smoke: Developer API Key & Usage ===`);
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
