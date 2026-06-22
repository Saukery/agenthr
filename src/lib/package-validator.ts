import * as fs from 'fs';
import * as path from 'path';
import * as yaml from 'yaml';
import {
  REQUIRED_FILES,
  FORBIDDEN_FILE_PATTERNS,
  DANGEROUS_SCRIPT_PATTERNS,
  RESTRICTED_RISK_LEVELS,
  type AgentPackageManifest,
  type AgentPackageValidationResult,
  type AgentPackageValidationIssue,
} from './package-schema';

function addIssue(
  issues: AgentPackageValidationIssue[],
  severity: AgentPackageValidationIssue['severity'],
  filePath: string,
  message: string
) {
  issues.push({ severity, path: filePath, message });
}

/** Recursively list all files under dir, relative to it */
function listFiles(dir: string): string[] {
  const result: string[] = [];
  const stack = [''];
  while (stack.length > 0) {
    const sub = stack.pop()!;
    const full = path.join(dir, sub);
    const entries = fs.readdirSync(full, { withFileTypes: true });
    for (const e of entries) {
      const rel = sub ? `${sub}/${e.name}` : e.name;
      if (e.isDirectory()) {
        stack.push(rel);
      } else {
        result.push(rel);
      }
    }
  }
  return result;
}

/** Check if any file name matches forbidden patterns */
function checkForbiddenFiles(
  files: string[],
  issues: AgentPackageValidationIssue[]
): void {
  for (const file of files) {
    const base = path.basename(file).toLowerCase();
    for (const pattern of FORBIDDEN_FILE_PATTERNS) {
      if (base.includes(pattern.toLowerCase())) {
        addIssue(issues, 'error', file, `Forbidden file detected (matches "${pattern}"). Remove this file.`);
      }
    }
  }
}

/** Check file contents for dangerous script patterns */
function checkDangerousScripts(
  dir: string,
  files: string[],
  issues: AgentPackageValidationIssue[]
): void {
  for (const file of files) {
    const fullPath = path.join(dir, file);
    try {
      const content = fs.readFileSync(fullPath, 'utf-8');
      for (const pattern of DANGEROUS_SCRIPT_PATTERNS) {
        if (pattern.test(content)) {
          addIssue(issues, 'error', file, `Dangerous script pattern detected: ${pattern}. Packages must not contain executable scripts.`);
          break; // one error per file is enough
        }
      }
    } catch {
      addIssue(issues, 'warning', file, 'Could not read file for script scanning.');
    }
  }
}

/** Validate agent.yaml content */
function validateManifest(
  manifest: unknown,
  issues: AgentPackageValidationIssue[]
): manifest is AgentPackageManifest {
  if (!manifest || typeof manifest !== 'object') {
    addIssue(issues, 'error', 'agent.yaml', 'Missing or invalid manifest.');
    return false;
  }
  const m = manifest as Record<string, unknown>;

  // Required string fields
  const requiredStrings = [
    'id', 'name', 'version', 'summary', 'roleCategory',
    'author', 'license', 'minAgentHRVersion', 'createdAt', 'updatedAt',
  ];
  for (const field of requiredStrings) {
    if (typeof m[field] !== 'string' || !m[field]) {
      addIssue(issues, 'error', 'agent.yaml', `Missing required field: "${field}".`);
    }
  }

  // riskLevel
  const riskLevel = m.riskLevel;
  if (typeof riskLevel !== 'string' || !['R0', 'R1', 'R2', 'R3', 'R4'].includes(riskLevel)) {
    addIssue(issues, 'error', 'agent.yaml', `riskLevel must be one of: R0, R1, R2, R3, R4. Got: ${riskLevel}.`);
  } else {
    // R3/R4 must be disabled
    if (RESTRICTED_RISK_LEVELS.includes(riskLevel as typeof RESTRICTED_RISK_LEVELS[number])) {
      if (m.disabled !== true) {
        addIssue(issues, 'error', 'agent.yaml', `Risk level ${riskLevel} requires "disabled: true" in V0.1/V0.2.`);
      }
    }
  }

  // compatibleTools
  if (!Array.isArray(m.compatibleTools) || m.compatibleTools.length === 0) {
    addIssue(issues, 'error', 'agent.yaml', 'compatibleTools must be a non-empty array.');
  }

  // deliveryTypes
  if (!Array.isArray(m.deliveryTypes) || m.deliveryTypes.length === 0) {
    addIssue(issues, 'error', 'agent.yaml', 'deliveryTypes must be a non-empty array.');
  }

  // permissions
  if (!Array.isArray(m.permissions)) {
    addIssue(issues, 'error', 'agent.yaml', 'permissions must be an array.');
  } else if (m.permissions.length === 0) {
    addIssue(issues, 'warning', 'agent.yaml', 'No permissions declared. Consider declaring explicit permissions.');
  }

  // version format (semver-ish)
  if (typeof m.version === 'string' && !/^\d+\.\d+\.\d+/.test(m.version as string)) {
    addIssue(issues, 'warning', 'agent.yaml', `Version "${m.version}" does not look like semver (x.y.z).`);
  }

  return true;
}

/** Main validation function */
export function validateAgentPackage(packageDir: string): AgentPackageValidationResult {
  const issues: AgentPackageValidationIssue[] = [];

  // 1. Directory exists
  if (!fs.existsSync(packageDir)) {
    addIssue(issues, 'error', packageDir, 'Package directory not found.');
    return { pass: false, issues, stats: { errors: issues.length, warnings: 0, infos: 0 } };
  }
  if (!fs.statSync(packageDir).isDirectory()) {
    addIssue(issues, 'error', packageDir, 'Not a directory.');
    return { pass: false, issues, stats: { errors: issues.length, warnings: 0, infos: 0 } };
  }

  // 2. Check required files
  const files = listFiles(packageDir);
  for (const required of REQUIRED_FILES) {
    if (!fs.existsSync(path.join(packageDir, required))) {
      addIssue(issues, 'error', required, `Required file missing: "${required}".`);
    }
  }

  // 3. Check agent.yaml exists and is valid
  const yamlPath = path.join(packageDir, 'agent.yaml');
  if (fs.existsSync(yamlPath)) {
    try {
      const raw = fs.readFileSync(yamlPath, 'utf-8');
      const manifest = yaml.parse(raw);
      validateManifest(manifest, issues);
    } catch (e) {
      addIssue(issues, 'error', 'agent.yaml', `Failed to parse agent.yaml: ${(e as Error).message}`);
    }
  }

  // 4. Scan forbidden file names
  checkForbiddenFiles(files, issues);

  // 5. Scan dangerous script patterns
  checkDangerousScripts(packageDir, files, issues);

  // 6. Optional: check for missing optional-but-recommended files
  for (const optional of ['workflow.md', 'install.md', 'license.md']) {
    if (!fs.existsSync(path.join(packageDir, optional))) {
      addIssue(issues, 'info', optional, `Optional file "${optional}" not found.`);
    }
  }

  // Compute stats
  const errors = issues.filter((i) => i.severity === 'error').length;
  const warnings = issues.filter((i) => i.severity === 'warning').length;
  const infos = issues.filter((i) => i.severity === 'info').length;

  return {
    pass: errors === 0,
    issues,
    stats: { errors, warnings, infos },
  };
}
