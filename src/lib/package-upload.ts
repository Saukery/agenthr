import * as fs from 'fs';
import * as path from 'path';
import * as crypto from 'crypto';
import { safeStoragePath, validateFilename, MAX_UPLOAD_SIZE, MAX_EXTRACT_FILES, STORAGE } from './storage-paths';
import { validateAgentPackage } from './package-validator';

interface UploadResult {
  success: boolean;
  error?: string;
  storedFilename?: string;
  storagePath?: string;
  extractedPath?: string;
  checksum?: string;
  sizeBytes?: number;
  validationResult?: ReturnType<typeof validateAgentPackage>;
}

/** Simulate saving a file to uploads/ (V0.5B: local only) */
export function simulateUpload(
  sourcePath: string,
  originalFilename: string
): UploadResult {
  if (!fs.existsSync(sourcePath)) return { success: false, error: 'Source file not found.' };
  if (!validateFilename(originalFilename)) return { success: false, error: 'Invalid or forbidden filename.' };

  const stats = fs.statSync(sourcePath);
  if (stats.size > MAX_UPLOAD_SIZE) return { success: false, error: 'File exceeds 5MB limit.' };

  const content = fs.readFileSync(sourcePath);
  const checksum = crypto.createHash('sha256').update(content).digest('hex');
  const storedFilename = `${Date.now()}_${originalFilename}`;
  const storagePath = safeStoragePath(path.join('uploads', storedFilename));
  if (!storagePath) return { success: false, error: 'Path traversal blocked.' };

  fs.writeFileSync(storagePath, content);

  return { success: true, storedFilename, storagePath, checksum, sizeBytes: stats.size };
}

/** Extract a safe directory copy from source dir */
export function extractAndValidate(sourceDir: string, packageId: string): UploadResult {
  const extractedPath = safeStoragePath(path.join('extracted', packageId));
  if (!extractedPath) return { success: false, error: 'Path traversal blocked.' };

  fs.mkdirSync(extractedPath, { recursive: true });

  const files = listSafeFiles(sourceDir);
  if (files === null) return { success: false, error: 'Too many files (max 100) or suspicious filename.' };

  for (const file of files) {
    const src = path.join(sourceDir, file);
    const dest = path.join(extractedPath, file);
    const destDir = path.dirname(dest);
    if (!dest.startsWith(extractedPath)) return { success: false, error: `Path traversal in extracted file: ${file}` };
    fs.mkdirSync(destDir, { recursive: true });
    fs.copyFileSync(src, dest);
  }

  const validationResult = validateAgentPackage(extractedPath);
  return { success: validationResult.pass, extractedPath, validationResult };
}

function listSafeFiles(dir: string): string[] | null {
  const result: string[] = [];
  const stack = [''];
  while (stack.length > 0) {
    const sub = stack.pop()!;
    const full = path.join(dir, sub);
    const entries = fs.readdirSync(full, { withFileTypes: true });
    for (const e of entries) {
      if (e.name.includes('..') || e.name.includes('/') || e.name.includes('\\')) return null;
      if (!validateFilename(e.name)) return null;
      const rel = sub ? `${sub}/${e.name}` : e.name;
      if (e.isDirectory()) { stack.push(rel); } else { result.push(rel); }
    }
  }
  if (result.length > MAX_EXTRACT_FILES) return null;
  return result;
}
