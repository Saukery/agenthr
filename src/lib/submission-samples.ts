import * as path from 'path';

interface SamplePackageMeta {
  slug: string;
  name: string;
  riskLevel: string;
  role: string;
  description: string;
}

const SAMPLES_BASE = path.resolve(process.cwd(), 'samples/agent-packages');

export const SAMPLE_PACKAGES: SamplePackageMeta[] = [
  {
    slug: 'code-review-agent',
    name: 'Code Review Agent',
    riskLevel: 'R1',
    role: 'coding',
    description: 'AI-powered code review for security, performance, and maintainability',
  },
  {
    slug: 'construction-claim-agent',
    name: 'Construction Claim Agent',
    riskLevel: 'R1',
    role: 'documentation',
    description: 'Construction claim document checker for FIDIC/NEC compliance',
  },
  {
    slug: 'finance-research-agent',
    name: 'Finance Research Agent',
    riskLevel: 'R1',
    role: 'research-analysis',
    description: 'Financial research with mandatory compliance disclaimer',
  },
  {
    slug: 'invalid-dangerous-agent',
    name: 'Invalid Dangerous Agent',
    riskLevel: 'R4',
    role: 'blocked',
    description: 'Test package — WILL FAIL validation (forbidden files, dangerous scripts)',
  },
];

/** Whitelist set for fast lookup */
const WHITELIST = new Set(SAMPLE_PACKAGES.map((p) => p.slug));

/**
 * Resolve the filesystem path for a whitelisted sample package.
 * Returns null if slug is not in the whitelist.
 */
export function resolveSamplePath(slug: string): string | null {
  if (!WHITELIST.has(slug)) return null;
  return path.join(SAMPLES_BASE, slug);
}

/**
 * Get package metadata by slug.
 */
export function getSampleMeta(slug: string): SamplePackageMeta | null {
  return SAMPLE_PACKAGES.find((p) => p.slug === slug) || null;
}
