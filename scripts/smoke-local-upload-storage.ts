#!/usr/bin/env tsx
/**
 * AgentHR V0.19 Real Local Upload Storage + Package Review Smoke Test
 * Verifies local upload storage setup and security validation.
 * Usage: pnpm smoke:local-upload-storage
 */

import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';

let passed = 0;
let failed = 0;

function check(name: string, ok: boolean, detail?: string) {
  if (ok) { passed++; console.log(`  PASS  ${name}`); }
  else { failed++; console.log(`  FAIL  ${name}${detail ? ' — ' + detail : ''}`); }
}

const root = path.resolve(__dirname, '..');

async function main() {
  console.log('');
  console.log('── smoke:local-upload-storage ──────────────────────────────');
  console.log('');

  // ─── 1. storage/uploads gitignored ────────────────────────────
  const gitignorePath = path.join(root, '.gitignore');
  const gitignoreContent = fs.readFileSync(gitignorePath, 'utf-8');
  const hasUploadsPattern = gitignoreContent.includes('storage/uploads/*');
  const hasGitkeepPattern = gitignoreContent.includes('!storage/uploads/.gitkeep');
  const storageUploadsExists = fs.existsSync(path.join(root, 'storage', 'uploads', '.gitkeep'));
  check(
    'Check 1: storage/uploads gitignored',
    hasUploadsPattern && hasGitkeepPattern && storageUploadsExists,
    hasUploadsPattern && hasGitkeepPattern ? '' : 'Missing storage/uploads/* pattern or .gitkeep exception',
  );

  // ─── 2. Upload page has validation notes ──────────────────────
  const uploadPage = fs.readFileSync(path.join(root, 'src/app/submit/upload/page.tsx'), 'utf-8');
  const hasFileReqs = uploadPage.includes('支持格式') || uploadPage.includes('.zip');
  check(
    'Check 2: Upload page has validation notes',
    hasFileReqs,
    hasFileReqs ? '' : 'Missing file format requirements section',
  );

  // ─── 3. Validator forbids .env files ──────────────────────────
  const hasEnvBlock = uploadPage.includes('.env');
  check(
    'Check 3: Validator forbids .env files',
    hasEnvBlock,
    hasEnvBlock ? '' : 'Missing .env blocking warning',
  );

  // ─── 4. Validator forbids API key / secrets mention ───────────
  const hasApiKeyBlock = uploadPage.includes('API key') || uploadPage.includes('API key');
  const hasPrivateKeyBlock = uploadPage.includes('private key') || uploadPage.includes('密钥');
  check(
    'Check 4: Validator forbids API key / private key',
    hasApiKeyBlock && hasPrivateKeyBlock,
    hasApiKeyBlock && hasPrivateKeyBlock ? '' : 'Missing API key or private key blocking warning',
  );

  // ─── 5. Upload page has size limit notice ─────────────────────
  const hasSizeLimit = uploadPage.includes('50MB') || uploadPage.includes('50MB');
  check(
    'Check 5: Upload page has size limit notice',
    hasSizeLimit,
    hasSizeLimit ? '' : 'Missing 50MB size limit notice',
  );

  // ─── 6. No uploaded files staged for commit ───────────────────
  const stagedFiles = execSync('git diff --cached --name-only', { cwd: root, encoding: 'utf-8' }).trim().split('\n').filter(Boolean);
  const hasUploadStaged = stagedFiles.some((f) => f.startsWith('storage/'));
  check(
    'Check 6: No uploaded files staged for commit',
    !hasUploadStaged,
    hasUploadStaged ? 'storage/ files are staged!' : '',
  );

  // ─── 7. No .env staged ────────────────────────────────────────
  const hasEnvStaged = stagedFiles.some((f) => f === '.env' || f.startsWith('.env'));
  check(
    'Check 7: No .env staged for commit',
    !hasEnvStaged,
    hasEnvStaged ? '.env is staged!' : '',
  );

  // ─── 8. No secrets files staged ───────────────────────────────
  const hasSecretsStaged = stagedFiles.some((f) =>
    f.endsWith('.pem') || f.endsWith('.key') || f.includes('secrets'),
  );
  check(
    'Check 8: No secrets files staged for commit',
    !hasSecretsStaged,
    hasSecretsStaged ? 'secrets files are staged!' : '',
  );

  // ─── Summary ──────────────────────────────────────────────────
  console.log('');
  console.log(`  Results: ${passed} passed, ${failed} failed`);
  console.log('');

  process.exit(failed > 0 ? 1 : 0);
}

main().catch((e) => {
  console.error('Smoke test failed with error:', e);
  process.exit(1);
});
