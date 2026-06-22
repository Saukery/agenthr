#!/usr/bin/env tsx
import * as path from 'path';
import { safeStoragePath, validateFilename } from '../src/lib/storage-paths';
import { simulateUpload, extractAndValidate } from '../src/lib/package-upload';
import { checkDownloadAvailability } from '../src/lib/package-download';
import * as fs from 'fs';

const BASE = path.resolve('.');
let passed = 0; let failed = 0;

function test(name: string, fn: () => boolean) {
  try { const ok = fn(); if (ok) { passed++; console.log(`  ✅ ${name}`); } else { failed++; console.log(`  ❌ ${name}`); } }
  catch (e: any) { failed++; console.log(`  ❌ ${name} — ${e.message}`); }
}

console.log('\n🔐 AgentHR V0.5B Upload/Download Smoke Test\n');

test('safeStoragePath normal', () => safeStoragePath('uploads/test.zip') !== null);
test('safeStoragePath traversal blocked', () => safeStoragePath('../etc/passwd') === null);
test('validateFilename normal', () => validateFilename('agent.yaml'));
test('validateFilename .env blocked', () => !validateFilename('.env'));
test('validateFilename id_rsa blocked', () => !validateFilename('id_rsa'));

const sampleFile = path.join(BASE, 'samples/agent-packages/code-review-agent/agent.yaml');
test('simulateUpload valid', () => simulateUpload(sampleFile, 'agent.yaml').success);
test('simulateUpload .env blocked', () => !simulateUpload(sampleFile, '.env').success);

test('download R1 available', () => checkDownloadAvailability('samples/code-review-agent', 'R1').success);
test('download R3 blocked', () => !checkDownloadAvailability('samples/code-review-agent', 'R3').success);
test('download R4 blocked', () => !checkDownloadAvailability('samples/code-review-agent', 'R4').success);
test('download invalid path', () => !checkDownloadAvailability('../etc/passwd', 'R1').success);

const extractDir = path.join(BASE, 'storage/extracted/smoke_test');
if (fs.existsSync(extractDir)) fs.rmSync(extractDir, { recursive: true });
test('extractAndValidate valid package', () => { const r = extractAndValidate(path.join(BASE, 'samples/agent-packages/code-review-agent'), 'smoke_test'); return r.success && !!r.validationResult; });

console.log(`\n  ─────────────────────────`);
console.log(`  Passed: ${passed}  Failed: ${failed}`);
console.log(`  ─────────────────────────\n`);
process.exit(failed > 0 ? 1 : 0);
