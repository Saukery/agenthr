import { NextResponse } from 'next/server';
import { ok, err, validateMockAuth } from '@/lib/runtime-api';
import { simulateUpload, extractAndValidate } from '@/lib/package-upload';
import { resolveSamplePath, getSampleMeta } from '@/lib/submission-samples';
import { prisma } from '@/lib/prisma';
import { execSync } from 'child_process';
import * as path from 'path';
import * as fs from 'fs';

// ─── POST /api/v1/packages/upload ──────────────────────────────────
// Upload a whitelisted sample agent package for validation and storage.
// Accepts { sampleSlug: string } — only pre-approved slugs are allowed.

export async function POST(request: Request) {
  // 1. Check mock auth
  if (!validateMockAuth(request)) {
    return NextResponse.json(
      err('UNAUTHORIZED', 'Missing or invalid Authorization header. Use: Bearer aghr_mock_xxx'),
      { status: 401 },
    );
  }

  // 2. Parse body
  let body: { sampleSlug?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      err('INVALID_INPUT', 'Request body must be valid JSON.'),
      { status: 400 },
    );
  }

  const { sampleSlug } = body;

  if (!sampleSlug || typeof sampleSlug !== 'string') {
    return NextResponse.json(
      err('INVALID_INPUT', 'Missing required field: sampleSlug (string).'),
      { status: 400 },
    );
  }

  // 3. Resolve & validate via whitelist (reuses submission-samples whitelist)
  const sourceDir = resolveSamplePath(sampleSlug);
  if (!sourceDir) {
    return NextResponse.json(
      err('INVALID_INPUT', `Sample slug "${sampleSlug}" is not in the whitelist. Allowed: code-review-agent, construction-claim-agent, finance-research-agent, invalid-dangerous-agent.`),
      { status: 400 },
    );
  }

  // Safety: ensure the resolved directory actually exists on disk
  if (!fs.existsSync(sourceDir)) {
    return NextResponse.json(
      err('RUNTIME_MOCK_ONLY', `Sample directory not found at resolved path: ${sourceDir}`),
      { status: 500 },
    );
  }

  const meta = getSampleMeta(sampleSlug);

  // 4. Create a tar.gz archive of the sample directory to simulate a real upload artifact
  const archiveFilename = `${sampleSlug}.tar.gz`;
  const archivePath = path.join(
    '/tmp',
    `aghr_upload_${Date.now()}_${sampleSlug}.tar.gz`,
  );

  execSync(
    `tar czf "${archivePath}" -C "${path.dirname(sourceDir)}" "${sampleSlug}"`,
  );

  try {
    // 5. Call simulateUpload — copies the archive to storage/uploads/
    const uploadResult = simulateUpload(archivePath, archiveFilename);
    if (!uploadResult.success) {
      return NextResponse.json(
        err('RUNTIME_MOCK_ONLY', `Upload failed: ${uploadResult.error}`),
        { status: 500 },
      );
    }

    // 6. Extract archive to a temp directory so extractAndValidate can read it
    const extractTempDir = path.join(
      '/tmp',
      `aghr_extracted_${sampleSlug}_${Date.now()}`,
    );
    fs.mkdirSync(extractTempDir, { recursive: true });
    execSync(`tar xzf "${archivePath}" -C "${extractTempDir}"`);

    let extractionResult: ReturnType<typeof extractAndValidate>;

    try {
      // 7. Call extractAndValidate — copies files to storage/extracted/{packageId} and validates
      const extractedSampleDir = path.join(extractTempDir, sampleSlug);
      const packageId = `sample_${sampleSlug}_${Date.now()}`;
      extractionResult = extractAndValidate(extractedSampleDir, packageId);
    } finally {
      // Clean up temp extraction directory
      try {
        fs.rmSync(extractTempDir, { recursive: true, force: true });
      } catch {
        // best-effort cleanup
      }
    }

    // 8. Create UploadedPackage record in DB
    const uploadedPackage = await prisma.uploadedPackage.create({
      data: {
        originalFilename: archiveFilename,
        storedFilename: uploadResult.storedFilename!,
        storagePath: uploadResult.storagePath!,
        extractedPath: extractionResult.success
          ? extractionResult.extractedPath
          : null,
        checksum: uploadResult.checksum!,
        sizeBytes: uploadResult.sizeBytes!,
        status: extractionResult.success ? 'VALIDATED' : 'VALIDATION_FAILED',
        validationResultJson: extractionResult.validationResult
          ? JSON.stringify(extractionResult.validationResult)
          : null,
      },
    });

    // 9. Return unified envelope
    return NextResponse.json(
      ok({
        id: uploadedPackage.id,
        slug: sampleSlug,
        name: meta?.name ?? sampleSlug,
        originalFilename: uploadedPackage.originalFilename,
        checksum: uploadedPackage.checksum,
        sizeBytes: uploadedPackage.sizeBytes,
        status: uploadedPackage.status,
        extractedPath: uploadedPackage.extractedPath,
        validation: extractionResult.validationResult
          ? {
              pass: extractionResult.validationResult.pass,
              issues: extractionResult.validationResult.issues,
              stats: extractionResult.validationResult.stats,
            }
          : null,
      }),
    );
  } finally {
    // Always clean up the temp archive file
    try {
      fs.unlinkSync(archivePath);
    } catch {
      // best-effort cleanup
    }
  }
}
