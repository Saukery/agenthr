import * as path from 'path';

const STORAGE_ROOT = path.resolve(process.cwd(), 'storage');

/** Ensure a path is confined within storage/ — return null if it escapes */
export function safeStoragePath(subpath: string): string | null {
  const resolved = path.resolve(STORAGE_ROOT, subpath);
  if (!resolved.startsWith(STORAGE_ROOT + path.sep) && resolved !== STORAGE_ROOT) return null;
  return resolved;
}

/** Validate that a filename does not contain path traversal or dangerous patterns */
export function validateFilename(filename: string): boolean {
  if (!filename || filename.includes('..') || filename.includes('/') || filename.includes('\\')) return false;
  const forbidden = ['.env', '.pem', 'id_rsa', 'id_ed25519', '.key', 'credentials', 'token', 'secret', '.secrets'];
  const lower = filename.toLowerCase();
  return !forbidden.some((p) => lower.includes(p));
}

export const STORAGE = {
  root: STORAGE_ROOT,
  packages: path.join(STORAGE_ROOT, 'packages'),
  uploads: path.join(STORAGE_ROOT, 'uploads'),
  extracted: path.join(STORAGE_ROOT, 'extracted'),
  downloads: path.join(STORAGE_ROOT, 'downloads'),
} as const;

/** Maximum upload size: 5 MB */
export const MAX_UPLOAD_SIZE = 5 * 1024 * 1024;
/** Maximum files per extracted package */
export const MAX_EXTRACT_FILES = 100;
