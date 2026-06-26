import { prisma } from './prisma';
import crypto from 'crypto';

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
  const hash = hashApiKey(key);
  return prisma.apiKeyMock.findFirst({ where: { keyHashMock: hash, status: 'ACTIVE' } });
}

export async function disableApiKey(id: string) {
  return prisma.apiKeyMock.update({ where: { id }, data: { status: 'REVOKED' } });
}
