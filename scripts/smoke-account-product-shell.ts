#!/usr/bin/env tsx
/**
 * smoke-account-product-shell.ts
 *
 * 10 smoke checks for the Account & Permission Product Shell (Module 1).
 *
 * Usage: tsx scripts/smoke-account-product-shell.ts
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
// 1. demo-user.ts exists
// ---------------------------------------------------------------------------
check(
  'demo-user.ts exists',
  () => {
    const fs = require('fs');
    return fs.existsSync('src/lib/demo-user.ts');
  },
  'File src/lib/demo-user.ts should exist in the project'
);

// ---------------------------------------------------------------------------
// 2. account page uses DEMO_USER or references demo user
// ---------------------------------------------------------------------------
check(
  'account page uses DEMO_USER',
  () => {
    const fs = require('fs');
    const content = fs.readFileSync('src/app/account/page.tsx', 'utf-8');
    return content.includes('DEMO_USER') || content.includes('demo_user');
  },
  'src/app/account/page.tsx should import and use DEMO_USER from demo-user'
);

// ---------------------------------------------------------------------------
// 3. account page has sections for uploads, orders, downloads, api keys, reviews
// ---------------------------------------------------------------------------
check(
  'account page covers all five stat areas',
  () => {
    const fs = require('fs');
    const content = fs.readFileSync('src/app/account/page.tsx', 'utf-8');
    const targets = ['upload', 'order', 'download', 'api-keys', 'apiKeys', 'reviews'];
    return targets.every((t) => content.includes(t));
  },
  'Account page must reference upload, orders, downloads, API keys, and reviews'
);

// ---------------------------------------------------------------------------
// 4. sign-in page mentions demo / demo account / no real password
// ---------------------------------------------------------------------------
check(
  'sign-in page mentions demo & no real password',
  () => {
    const fs = require('fs');
    const content = fs.readFileSync('src/app/auth/sign-in/page.tsx', 'utf-8');
    const hasDemo = content.includes('Demo') || content.includes('demo');
    const hasNoRealPassword =
      content.includes('不保存真实密码') ||
      content.includes('No real passwords') ||
      content.includes('no real passwords');
    return hasDemo && hasNoRealPassword;
  },
  'Sign-in page must display demo account notice and mention no real passwords are stored'
);

// ---------------------------------------------------------------------------
// 5. register page links to account
// ---------------------------------------------------------------------------
check(
  'register page links to /account',
  () => {
    const fs = require('fs');
    const content = fs.readFileSync('src/app/auth/register/page.tsx', 'utf-8');
    return content.includes('href="/account"') || content.includes("href='/account'");
  },
  'Register page should have a link to /account for post-registration navigation'
);

// ---------------------------------------------------------------------------
// 6. pages use i18n t() or cookies
// ---------------------------------------------------------------------------
check(
  'pages use i18n t() or cookies',
  () => {
    const fs = require('fs');
    const pages = [
      'src/app/account/page.tsx',
      'src/app/auth/sign-in/page.tsx',
      'src/app/auth/register/page.tsx',
    ];
    return pages.every((p) => {
      const content = fs.readFileSync(p, 'utf-8');
      return content.includes('t(') && content.includes('cookies()');
    });
  },
  'All three pages should import and use t() for i18n and cookies() for lang detection'
);

// ---------------------------------------------------------------------------
// 7. no .env staged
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
// 8. no secrets
// ---------------------------------------------------------------------------
check(
  'no secrets in source',
  () => {
    const fs = require('fs');
    const files = [
      'src/app/account/page.tsx',
      'src/app/auth/sign-in/page.tsx',
      'src/app/auth/register/page.tsx',
      'src/lib/demo-user.ts',
    ];
    const secretPatterns = [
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
  'Source files should not contain real secrets (API keys, passwords, tokens, JWTs)'
);

// ---------------------------------------------------------------------------
// 9. demo-user exports DEMO_USER with expected shape
// ---------------------------------------------------------------------------
check(
  'DEMO_USER has expected keys',
  () => {
    const { DEMO_USER } = require('../src/lib/demo-user');
    const expectedKeys = ['id', 'nameEn', 'nameZh', 'email', 'userType', 'registeredAt', 'subscriptions'];
    return expectedKeys.every((k) => k in DEMO_USER);
  },
  'DEMO_USER export should contain id, nameEn, nameZh, email, userType, registeredAt, subscriptions'
);

// ---------------------------------------------------------------------------
// 10. DEMO_USER.subscriptions has buyers, developers, enterprise flags
// ---------------------------------------------------------------------------
check(
  'DEMO_USER.subscriptions covers buyer/developer/enterprise',
  () => {
    const { DEMO_USER } = require('../src/lib/demo-user');
    const subs = DEMO_USER.subscriptions;
    return typeof subs.buyers === 'boolean' &&
           typeof subs.developers === 'boolean' &&
           typeof subs.enterprise === 'boolean';
  },
  'DEMO_USER.subscriptions should have boolean flags for buyers, developers, enterprise'
);

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------
const passed = checks.filter((c) => c.pass).length;
const failed = checks.filter((c) => !c.pass).length;

console.log(`\n=== Smoke: Account Product Shell ===`);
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
