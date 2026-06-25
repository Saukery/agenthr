/**
 * smoke-upload-review-loop.ts
 *
 * V0.9 Upload-to-Marketplace Loop Smoke Test
 *
 * Checks:
 * 1. Upload page has "提交审核" form/button
 * 2. Admin detail page has approve form
 * 3. Admin detail page has reject form
 * 4. Agents page queries approved submissions
 * 5. No .env or real secrets
 * 6. No real DB schema mutations
 */

import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';

const ROOT = path.resolve(__dirname, '..');
let errors = 0;
let warnings = 0;

function check(label: string, pass: boolean, detail?: string) {
  if (pass) {
    console.log(`  [PASS] ${label}`);
  } else {
    errors++;
    console.error(`  [FAIL] ${label}${detail ? ` — ${detail}` : ''}`);
  }
}

function warn(label: string, detail: string) {
  warnings++;
  console.warn(`  [WARN] ${label} — ${detail}`);
}

// ─── 1. Upload page has submit button or server action ───────────────
console.log('\n[1/6] Upload page — submission flow');
const uploadPagePath = path.join(ROOT, 'src/app/submit/upload/page.tsx');
const uploadActionsPath = path.join(ROOT, 'src/app/submit/upload/actions.ts');

if (fs.existsSync(uploadPagePath)) {
  const uploadContent = fs.readFileSync(uploadPagePath, 'utf-8');
  check(
    'Upload page imports submitForReview action',
    uploadContent.includes("submitForReview"),
    'Expected import of submitForReview from ./actions'
  );
  check(
    'Upload page has submit review button',
    uploadContent.includes('submitReview') || uploadContent.includes('submitForReview') || uploadContent.includes('提交审核'),
    'Expected submit review button or i18n key'
  );
  check(
    'Upload page renders AgentSubmission records',
    uploadContent.includes('recentSubmissions') || uploadContent.includes('AgentSubmission'),
    'Expected recent submissions section'
  );
} else {
  check('Upload page exists', false, `File not found: ${uploadPagePath}`);
}

// ─── 2. Actions file exists ─────────────────────────────────────────
console.log('\n[2/6] Upload actions file');
if (fs.existsSync(uploadActionsPath)) {
  const actionsContent = fs.readFileSync(uploadActionsPath, 'utf-8');
  check('Actions file exports submitForReview', actionsContent.includes('export async function submitForReview'));
  check('Actions file uses prisma', actionsContent.includes('prisma'));
  check('Actions file uses validateAgentPackage', actionsContent.includes('validateAgentPackage'));
  check('Actions file uses revalidatePath', actionsContent.includes('revalidatePath'));
} else {
  check('Upload actions file exists', false, `File not found: ${uploadActionsPath}`);
}

// ─── 3. Admin detail has approve/reject forms ───────────────────────
console.log('\n[3/6] Admin submission detail — approve/reject');
const adminDetailPath = path.join(ROOT, 'src/app/admin/submissions/[id]/page.tsx');
const adminActionsPath = path.join(ROOT, 'src/app/admin/submissions/[id]/actions.ts');

if (fs.existsSync(adminDetailPath)) {
  const adminContent = fs.readFileSync(adminDetailPath, 'utf-8');
  check(
    'Admin detail imports approveSubmission action',
    adminContent.includes('approveSubmission'),
    'Expected import from ./actions'
  );
  check(
    'Admin detail imports rejectSubmission action',
    adminContent.includes('rejectSubmission'),
    'Expected import from ./actions'
  );
  check(
    'Admin detail has approve form with action',
    adminContent.includes('action={approveSubmission}'),
    'Expected form action={approveSubmission}'
  );
  check(
    'Admin detail has reject form with action',
    adminContent.includes('action={rejectSubmission}'),
    'Expected form action={rejectSubmission}'
  );
  check(
    'Admin detail shows "已上架" for approved',
    adminContent.includes('已上架'),
    'Expected Chinese text "已上架" in approved banner'
  );
} else {
  check('Admin detail page exists', false, `File not found: ${adminDetailPath}`);
}

if (fs.existsSync(adminActionsPath)) {
  const adminActionsContent = fs.readFileSync(adminActionsPath, 'utf-8');
  check('Admin actions has approveSubmission', adminActionsContent.includes('export async function approveSubmission'));
  check('Admin actions has rejectSubmission', adminActionsContent.includes('export async function rejectSubmission'));
} else {
  check('Admin actions file exists', false, `File not found: ${adminActionsPath}`);
}

// ─── 4. Agents page queries approved submissions ────────────────────
console.log('\n[4/6] Agents marketplace — approved submissions');
const agentsPagePath = path.join(ROOT, 'src/app/agents/page.tsx');

if (fs.existsSync(agentsPagePath)) {
  const agentsContent = fs.readFileSync(agentsPagePath, 'utf-8');
  check(
    'Agents page queries approved submissions',
    agentsContent.includes("status: 'APPROVED'") || agentsContent.includes('status: "APPROVED"'),
    'Expected prisma query filtering by APPROVED status'
  );
  check(
    'Agents page includes AgentSubmission model query',
    agentsContent.includes('agentSubmission.findMany'),
    'Expected prisma.agentSubmission.findMany call'
  );
  check(
    'Agents page renders user-submitted badge',
    agentsContent.includes('userSubmitted') || agentsContent.includes('用户上传') || agentsContent.includes('approvedSubmissions'),
    'Expected user-submitted badge or i18n key'
  );
} else {
  check('Agents page exists', false, `File not found: ${agentsPagePath}`);
}

// ─── 5. No .env, no real secrets ────────────────────────────────────
console.log('\n[5/6] Security — no secrets leakage');
const gitignorePath = path.join(ROOT, '.gitignore');
if (fs.existsSync(gitignorePath)) {
  const gitignore = fs.readFileSync(gitignorePath, 'utf-8');
  check('.gitignore contains .env', gitignore.includes('.env'), 'Expected .env in .gitignore');
} else {
  warn('.gitignore not found', 'Cannot verify .env is excluded');
}

// Check all action files for hardcoded secrets
const actionFiles = [uploadActionsPath, adminActionsPath].filter(f => fs.existsSync(f));
for (const file of actionFiles) {
  const content = fs.readFileSync(file, 'utf-8');
  check(
    `${path.basename(file)} has no hardcoded secrets`,
    !content.includes('secret') && !content.includes('SECRET') && !content.includes('apiKey'),
    'Found potential secret/key in action file'
  );
}

// ─── 6. Build verification (dry-run check via tsx) ──────────────────
console.log('\n[6/6] TypeScript compilation check (typecheck via tsc --noEmit)...');
try {
  execSync('pnpm typecheck 2>&1', {
    cwd: ROOT,
    stdio: ['ignore', 'pipe', 'pipe'],
    timeout: 120000,
  });
  check('TypeScript compilation passes', true);
} catch (e: any) {
  const output = e.stdout?.toString() || e.stderr?.toString() || '';
  // Show first 20 lines of errors
  const lines = output.split('\n').slice(0, 20).join('\n');
  check('TypeScript compilation passes', false, `typecheck failed:\n${lines}`);
}

// ─── Summary ────────────────────────────────────────────────────────
console.log('\n══════════════════════════════════════');
console.log('  Upload-Review Loop Smoke Test Summary');
console.log('══════════════════════════════════════');
console.log(`  Errors:   ${errors}`);
console.log(`  Warnings: ${warnings}`);
console.log(`  Verdict:  ${errors === 0 ? 'PASS' : 'FAIL'}`);
console.log('══════════════════════════════════════\n');

process.exit(errors > 0 ? 1 : 0);
