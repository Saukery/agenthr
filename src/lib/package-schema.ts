// ─── Agent Package V0.2 Schema ─────────────────────────────────

/** Supported risk levels */
export type AgentPackageRiskLevel = 'R0' | 'R1' | 'R2' | 'R3' | 'R4';

/** Permission scope */
export type AgentPackagePermission =
  | 'read:files'
  | 'write:files'
  | 'execute:code'
  | 'network:outbound'
  | 'network:inbound'
  | 'send:messages'
  | 'call:api'
  | 'access:database'
  | 'manage:users'
  | 'manage:billing';

/** How the agent is delivered */
export type AgentPackageDeliveryType =
  | 'claude-code-skill'
  | 'cursor-rule'
  | 'dify-workflow'
  | 'coze-bot'
  | 'gpt-custom'
  | 'openclaw-skill'
  | 'mcp-server'
  | 'langgraph-graph'
  | 'crewai-crew'
  | 'prompt-only'
  | 'markdown-spec';

/** Compatible tool platform */
export type AgentPackageCompatibleTool =
  | 'claude-code'
  | 'cursor'
  | 'dify'
  | 'coze'
  | 'gpts'
  | 'openclaw'
  | 'mcp'
  | 'langgraph-crewai';

/** Validation severity */
export type AgentPackageValidationSeverity = 'error' | 'warning' | 'info';

/** Single validation issue */
export interface AgentPackageValidationIssue {
  severity: AgentPackageValidationSeverity;
  path: string;
  message: string;
}

/** Full validation result */
export interface AgentPackageValidationResult {
  pass: boolean;
  issues: AgentPackageValidationIssue[];
  stats: {
    errors: number;
    warnings: number;
    infos: number;
  };
}

/** Agent Package Manifest (agent.yaml) */
export interface AgentPackageManifest {
  id: string;
  name: string;
  version: string;
  summary: string;
  roleCategory: string;
  industryCategory?: string;
  compatibleTools: AgentPackageCompatibleTool[];
  deliveryTypes: AgentPackageDeliveryType[];
  riskLevel: AgentPackageRiskLevel;
  permissions: AgentPackagePermission[];
  author: string;
  license: string;
  minAgentHRVersion: string;
  createdAt: string;
  updatedAt: string;
  disabled?: boolean;
  complianceNotes?: string;
}

/** Required files in a package */
export const REQUIRED_FILES = [
  'agent.yaml',
  'README.md',
  'system_prompt.md',
  'risk_card.md',
] as const;

/** Optional files in a package */
export const OPTIONAL_FILES = [
  'workflow.md',
  'install.md',
  'examples/input.example.md',
  'examples/output.example.md',
  'evals/eval_cases.json',
  'knowledge/README.md',
  'license.md',
] as const;

/** Forbidden file names/patterns */
export const FORBIDDEN_FILE_PATTERNS = [
  '.env',
  '.pem',
  'id_rsa',
  'id_ed25519',
  'ssh-private-key',
  'credentials',
  'token',
  'secret',
  '.secrets',
  'private.key',
  'known_hosts',
] as const;

/** Dangerous script content patterns */
export const DANGEROUS_SCRIPT_PATTERNS = [
  /postinstall\s*:/i,
  /curl\s+.*\|\s*(sh|bash)/i,
  /wget\s+.*\|\s*(sh|bash)/i,
  /rm\s+-rf\s+\//,
  /rm\s+-rf\s+~/,
  /chmod\s+-R\s+777/,
  /sudo\s+/,
  /eval\s*\(/,
  /bash\s+-c/,
  /\/dev\/null.*>\s*\//,
  />\s*\/etc\//,
  /dd\s+if=/,
  /mkfs\./,
] as const;

/** Valid risk levels */
export const RISK_LEVELS = ['R0', 'R1', 'R2', 'R3', 'R4'] as const;

/** Risk level requires disabled flag */
export const RESTRICTED_RISK_LEVELS: AgentPackageRiskLevel[] = ['R3', 'R4'];
