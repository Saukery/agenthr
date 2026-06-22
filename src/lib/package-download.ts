import { safeStoragePath, STORAGE } from './storage-paths';
import * as fs from 'fs';

interface DownloadResult {
  success: boolean;
  error?: string;
  packagePath?: string;
  exists?: boolean;
  artifacts?: { name: string; size: number }[];
}

/** Check if a download grant's package is available */
export function checkDownloadAvailability(packagePath: string, riskLevel: string): DownloadResult {
  // R3/R4 blocked
  if (riskLevel === 'R3' || riskLevel === 'R4') {
    return { success: false, error: `R3/R4 agents are not available for download in V0.5B. Risk level: ${riskLevel}` };
  }
  const safePath = safeStoragePath(packagePath);
  if (!safePath) return { success: false, error: 'Invalid package path.' };

  const exists = fs.existsSync(safePath);
  if (!exists) {
    return { success: true, exists: false, packagePath, artifacts: [] };
  }

  const files = fs.readdirSync(safePath).filter((f) => !f.startsWith('.'));
  const artifacts = files.map((f) => {
    const stat = fs.statSync(`${safePath}/${f}`);
    return { name: f, size: stat.size };
  });

  return { success: true, exists: true, packagePath, artifacts };
}

/** Generate a mock download manifest for an authorized download */
export function generateDownloadManifest(
  grantId: string,
  packagePath: string,
  agentName: string
): { manifest: Record<string, unknown> } {
  return {
    manifest: {
      grantId,
      packagePath,
      agentName,
      format: 'zip',
      generatedAt: new Date().toISOString(),
      checksum: 'sha256:mock_v0.5b_' + Date.now(),
      notice: 'V0.5B local delivery. For production, this would return a signed S3/OSS download URL.',
    },
  };
}
