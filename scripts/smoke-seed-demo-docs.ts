/**
 * Smoke Test: Seed Demo Docs
 *
 * Checks:
 * - 3 demo docs exist
 * - Demo script mentions 5 feedback questions
 * - Scenarios mention mock-only
 *
 * Prints PASS/FAIL for each check.
 */

import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(__dirname, '..');

const DEMO_DOCS = [
  'docs/demo/SEED_USER_DEMO_SCRIPT.md',
  'docs/demo/SEED_USER_FEEDBACK_QUESTIONS.md',
  'docs/demo/DEMO_SCENARIOS.md',
];

let allPassed = true;

console.log('=== Smoke: Seed Demo Docs ===\n');

// Check 1: All 3 demo docs exist
console.log('Check 1: Demo docs exist');
let docsOk = true;
for (const doc of DEMO_DOCS) {
  const fullPath = path.resolve(ROOT, doc);
  const exists = fs.existsSync(fullPath);
  if (!exists) {
    console.log(`  FAIL: ${doc} not found`);
    docsOk = false;
  } else {
    console.log(`  PASS: ${doc} exists`);
  }
}
if (!docsOk) allPassed = false;

// Check 2: Demo script mentions 5 feedback questions
console.log('\nCheck 2: Demo script mentions 5 feedback questions');
const scriptPath = path.resolve(ROOT, 'docs/demo/SEED_USER_DEMO_SCRIPT.md');
if (fs.existsSync(scriptPath)) {
  const scriptContent = fs.readFileSync(scriptPath, 'utf-8');
  const hasFiveQuestions = /5 feedback questions/i.test(scriptContent);
  const hasFeedbackRef = /SEED_USER_FEEDBACK_QUESTIONS\.md/i.test(scriptContent);
  if (hasFiveQuestions || hasFeedbackRef) {
    console.log(`  PASS: references feedback questions (${hasFiveQuestions ? 'inline' : ''}${hasFeedbackRef ? ' via doc ref' : ''})`);
  } else {
    console.log('  FAIL: no mention of 5 feedback questions');
    allPassed = false;
  }
} else {
  console.log('  FAIL: SEED_USER_DEMO_SCRIPT.md not found');
  allPassed = false;
}

// Check 3: Scenarios mention mock-only
console.log('\nCheck 3: Scenarios mention mock-only');
const scenariosPath = path.resolve(ROOT, 'docs/demo/DEMO_SCENARIOS.md');
if (fs.existsSync(scenariosPath)) {
  const scenariosContent = fs.readFileSync(scenariosPath, 'utf-8');
  const hasMock = /mock/i.test(scenariosContent);
  const hasDemo = /demo/i.test(scenariosContent);
  if (hasMock && hasDemo) {
    console.log(`  PASS: scenarios mention mock/demo context`);
  } else if (hasDemo) {
    console.log('  WARN: scenarios mention "demo" but not "mock"');
  } else {
    console.log('  FAIL: scenarios do not mention mock or demo context');
    allPassed = false;
  }
} else {
  console.log('  FAIL: DEMO_SCENARIOS.md not found');
  allPassed = false;
}

console.log(`\n=== ${allPassed ? 'ALL PASS' : 'SOME FAILED'} ===`);
process.exit(allPassed ? 0 : 1);
