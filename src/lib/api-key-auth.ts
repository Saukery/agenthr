import { prisma } from './prisma';
import crypto from 'crypto';

/** Demo runtime key — always valid, no DB seeding required. */
export const DEMO_RUNTIME_KEY = 'aghr_mock_demo_key';
const DEMO_RUNTIME_KEY_HASH = crypto.createHash('sha256').update(DEMO_RUNTIME_KEY).digest('hex');

export function generateApiKey(): { full: string; prefix: string; hash: string } {
  const id = crypto.randomBytes(8).toString('hex');
  const full = `aghr_mock_${id}`;
  return { full, prefix: 'aghr_mock_', hash: hashApiKey(full) };
}
export function hashApiKey(key: string): string {
  return crypto.createHash('sha256').update(key).digest('hex');
}
export function maskApiKey(full: string): string {
  if (full.length <= 12) return full;
  return full.substring(0, 14) + '****' + full.substring(full.length - 4);
}

export async function validateApiKey(authHeader: string | null) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const key = authHeader.slice(7).trim();

  // Demo runtime key — bypass DB, always valid for local/demo development
  if (key === DEMO_RUNTIME_KEY) {
    return {
      id: 'demo_runtime_key_001',
      keyHashMock: DEMO_RUNTIME_KEY_HASH,
      prefix: 'aghr_mock_',
      label: 'Demo Runtime Key',
      status: 'ACTIVE' as const,
      scopes: 'read:agents write:runs read:usage',
      developerId: 'dev_001',
      lastUsedAt: null as Date | null,
      createdAt: new Date('2026-01-01'),
    };
  }

  const hash = hashApiKey(key);
  return prisma.apiKeyMock.findFirst({ where: { keyHashMock: hash, status: 'ACTIVE' } });
}

export async function disableApiKey(id: string) {
  return prisma.apiKeyMock.update({ where: { id }, data: { status: 'REVOKED' } });
}
