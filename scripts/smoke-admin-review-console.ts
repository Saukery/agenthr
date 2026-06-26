#!/usr/bin/env tsx
/**
 * smoke-admin-review-console.ts
 *
 * 10 smoke checks for Module 4: Admin Review Console Completion.
 *
 * Usage: tsx scripts/smoke-admin-review-console.ts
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
// 1. admin page has submission stats (pending/approved/rejected counts)
// ---------------------------------------------------------------------------
check(
  'admin page shows pending/approved/rejected stats',
  () => {
    const fs = require('fs');
    const content = fs.readFileSync('src/app/admin/page.tsx', 'utf-8');
    return (
      content.includes('pendingCount') &&
      content.includes('approvedCount') &&
      content.includes('rejectedCount') &&
      content.includes('blockedCount')
    );
  },
  'Admin page must query and display pending, approved, rejected, and R3/R4 blocked submission counts'
);

// ---------------------------------------------------------------------------
// 2. submissions page has status filter
// ---------------------------------------------------------------------------
check(
  'submissions page has status filter pills',
  () => {
    const fs = require('fs');
    const content = fs.readFileSync('src/app/admin/submissions/page.tsx', 'utf-8');
    return content.includes('Filter by status') && content.includes('/admin/submissions?status=');
  },
  'Submissions page should have filter pills for filtering by submission status'
);

// ---------------------------------------------------------------------------
// 3. detail page has review decisions (audit log)
// ---------------------------------------------------------------------------
check(
  'detail page has audit log section',
  () => {
    const fs = require('fs');
    const content = fs.readFileSync('src/app/admin/submissions/[id]/page.tsx', 'utf-8');
    return content.includes('审核日志') && content.includes('Audit Log');
  },
  'Submission detail page should contain an audit log section showing review decisions'
);

// ---------------------------------------------------------------------------
// 4. detail page has validation issues or risk info
// ---------------------------------------------------------------------------
check(
  'detail page has validation results section',
  () => {
    const fs = require('fs');
    const content = fs.readFileSync('src/app/admin/submissions/[id]/page.tsx', 'utf-8');
    return content.includes('Validation Results') || content.includes('validation');
  },
  'Submission detail page should show validation results with issue severity'
);

// ---------------------------------------------------------------------------
// 5. R3/R4 block exists in detail or admin
// ---------------------------------------------------------------------------
check(
  'R3/R4 block notice exists in detail or admin',
  () => {
    const fs = require('fs');
    const detailContent = fs.readFileSync('src/app/admin/submissions/[id]/page.tsx', 'utf-8');
    const adminContent = fs.readFileSync('src/app/admin/page.tsx', 'utf-8');
    return (
      detailContent.includes('R3') || detailContent.includes('R4') || detailContent.includes('BLOCKED') ||
      adminContent.includes('R3') || adminContent.includes('R4') || adminContent.includes('blocked')
    );
  },
  'At least one of the admin pages should contain R3/R4 block notices'
);

// ---------------------------------------------------------------------------
// 6. admin warning exists
// ---------------------------------------------------------------------------
check(
  'admin page shows demo/mock-only warning',
  () => {
    const fs = require('fs');
    const adminContent = fs.readFileSync('src/app/admin/page.tsx', 'utf-8');
    const submissionsContent = fs.readFileSync('src/app/admin/submissions/page.tsx', 'utf-8');
    return (
      adminContent.includes('仅演示') || adminContent.includes('mock') ||
      submissionsContent.includes('仅演示') || submissionsContent.includes('mock')
    );
  },
  'Admin pages should contain a demo/mock-only warning banner'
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
// 8. no secrets in source
// ---------------------------------------------------------------------------
check(
  'no secrets in source',
  () => {
    const fs = require('fs');
    const files = [
      'src/app/admin/page.tsx',
      'src/app/admin/submissions/page.tsx',
      'src/app/admin/submissions/[id]/page.tsx',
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
// 9. submissions page filter pills cover Pending/Approved/Rejected
// ---------------------------------------------------------------------------
check(
  'filter pills include Pending/Approved/Rejected statuses',
  () => {
    const fs = require('fs');
    const content = fs.readFileSync('src/app/admin/submissions/page.tsx', 'utf-8');
    return content.includes('NEEDS_REVIEW') && content.includes('APPROVED') && content.includes('REJECTED');
  },
  'Status filter should cover NEEDS_REVIEW (pending), APPROVED, and REJECTED statuses'
);

// ---------------------------------------------------------------------------
// 10. detail page has 审核日志 section header
// ---------------------------------------------------------------------------
check(
  'detail page uses 审核日志 as section header',
  () => {
    const fs = require('fs');
    const content = fs.readFileSync('src/app/admin/submissions/[id]/page.tsx', 'utf-8');
    return content.includes('审核日志') && content.includes('Audit Log');
  },
  'The detail page audit log section should have the Chinese title "审核日志" and English "Audit Log"'
);

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------
const passed = checks.filter((c) => c.pass).length;
const failed = checks.filter((c) => !c.pass).length;

console.log(`\n=== Smoke: Admin Review Console ===`);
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
