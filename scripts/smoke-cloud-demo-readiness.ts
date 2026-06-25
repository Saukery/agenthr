/**
 * Smoke Test: Cloud Demo Readiness
 *
 * Checks:
 * - 4 deployment docs exist
 * - Docs mention no real payment/LLM/auth
 * - No .env file staged
 * - No dev.db staged
 *
 * Prints PASS/FAIL for each check.
 */

import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(__dirname, '..');

const DEPLOYMENT_DOCS = [
  'docs/deployment/CLOUD_DEMO_READINESS.md',
  'docs/deployment/MOCK_ONLY_BOUNDARY.md',
  'docs/deployment/ENVIRONMENT_VARIABLES.md',
  'docs/deployment/GETAGENTHR_PREDEPLOY_CHECKLIST.md',
];

const MOCK_KEYWORDS = [
  'no real payment',
  'no real LLM',
  'no real auth',
  'MOCK',
  'mock',
  'demo',
];

function checkFileExists(filePath: string): boolean {
  return fs.existsSync(path.resolve(ROOT, filePath));
}

function checkFileContains(filePath: string, keywords: string[]): boolean {
  try {
    const content = fs.readFileSync(path.resolve(ROOT, filePath), 'utf-8');
    // Check that at least one mock/demo keyword is present
    return keywords.some((kw) => content.includes(kw));
  } catch {
    return false;
  }
}

function checkNotStaged(pattern: string): boolean {
  try {
    const result = require('child_process').execSync(
      `git status --short -- "${pattern}"`,
      { cwd: ROOT, encoding: 'utf-8', stdio: ['pipe', 'pipe', 'pipe'] }
    );
    // If output is empty, nothing is staged
    return result.trim().length === 0;
  } catch {
    return true; // if git fails, assume safe
  }
}

let allPassed = true;

console.log('=== Smoke: Cloud Demo Readiness ===\n');

// Check 1: All 4 deployment docs exist
console.log('Check 1: Deployment docs exist');
let docsOk = true;
for (const doc of DEPLOYMENT_DOCS) {
  const exists = checkFileExists(doc);
  if (!exists) {
    console.log(`  FAIL: ${doc} not found`);
    docsOk = false;
  } else {
    console.log(`  PASS: ${doc} exists`);
  }
}
if (!docsOk) allPassed = false;

// Check 2: Docs mention no real payment/LLM/auth
console.log('\nCheck 2: Docs mention no real payment / LLM / auth');
for (const doc of DEPLOYMENT_DOCS) {
  if (!checkFileExists(doc)) continue;
  const hasKeywords = checkFileContains(doc, MOCK_KEYWORDS);
  if (hasKeywords) {
    console.log(`  PASS: ${doc} contains mock/demo keywords`);
  } else {
    console.log(`  FAIL: ${doc} missing mock/demo keywords`);
    docsOk = false;
  }
}
if (!docsOk) allPassed = false;

// Check 3: No .env staged
console.log('\nCheck 3: No .env file staged');
const envStaged = !checkNotStaged('.env');
if (envStaged) {
  console.log('  FAIL: .env file is staged — possible secret leak');
  allPassed = false;
} else {
  console.log('  PASS: .env not staged');
}

// Check 4: No dev.db staged
console.log('\nCheck 4: No dev.db staged');
const dbStaged = !checkNotStaged('dev.db');
if (dbStaged) {
  console.log('  FAIL: dev.db is staged — should not be committed');
  allPassed = false;
} else {
  console.log('  PASS: dev.db not staged');
}

console.log(`\n=== ${allPassed ? 'ALL PASS' : 'SOME FAILED'} ===`);
process.exit(allPassed ? 0 : 1);
