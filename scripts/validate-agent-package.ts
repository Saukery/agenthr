#!/usr/bin/env tsx
/**
 * AgentHR Package Validator CLI
 *
 * Usage: pnpm package:validate <path-to-package-dir>
 */

import * as path from 'path';
import { validateAgentPackage } from '../src/lib/package-validator';

const targetPath = process.argv[2];

if (!targetPath) {
  console.error('Usage: pnpm package:validate <path-to-package-dir>');
  process.exit(1);
}

const packageDir = path.resolve(targetPath);

console.log(`\n  Validating: ${packageDir}\n`);

const result = validateAgentPackage(packageDir);

if (result.issues.length === 0) {
  console.log('  No issues found.');
} else {
  const icons: Record<string, string> = { error: '✖', warning: '⚠', info: 'ℹ' };
  for (const issue of result.issues) {
    const icon = icons[issue.severity] || '?';
    console.log(`  ${icon} [${issue.severity.toUpperCase().padEnd(7)}] ${issue.path}`);
    console.log(`    ${issue.message}\n`);
  }
}

console.log(`  ─────────────────────────────`);
console.log(`  Errors:   ${result.stats.errors}`);
console.log(`  Warnings: ${result.stats.warnings}`);
console.log(`  Infos:    ${result.stats.infos}`);
console.log(`  ─────────────────────────────`);
console.log(`  Result:   ${result.pass ? 'PASS' : 'FAIL'}\n`);

process.exit(result.pass ? 0 : 1);
