import { NextResponse } from 'next/server';
import { ok, err, validateMockAuth } from '@/lib/runtime-api';
import {
  checkDownloadAvailability,
  generateDownloadManifest,
} from '@/lib/package-download';
import { prisma } from '@/lib/prisma';

// ─── GET /api/v1/downloads/[grantId] ───────────────────────────────
// Check download availability for a granted package and return a manifest
// if the package files exist on disk.

export async function GET(
  request: Request,
  { params }: { params: Promise<{ grantId: string }> },
) {
  // 1. Check mock auth
  if (!validateMockAuth(request)) {
    return NextResponse.json(
      err('UNAUTHORIZED', 'Missing or invalid Authorization header. Use: Bearer aghr_mock_xxx'),
      { status: 401 },
    );
  }

  const { grantId } = await params;

  // 2. Fetch DownloadGrant from DB, joining agent + riskLevel
  const grant = await prisma.downloadGrant.findUnique({
    where: { id: grantId },
    include: {
      agent: {
        include: { riskLevel: true },
      },
    },
  });

  // 3. Not found → 404
  if (!grant) {
    return NextResponse.json(
      err('AGENT_NOT_FOUND', `Download grant "${grantId}" not found.`),
      { status: 404 },
    );
  }

  // 4. Grant must be ACTIVE
  if (grant.status !== 'ACTIVE') {
    return NextResponse.json(
      err('AGENT_BLOCKED', `Download grant is "${grant.status}", not ACTIVE. Cannot proceed.`),
      { status: 403 },
    );
  }

  // 5. Block R3/R4 agents from download
  const riskLevelCode = grant.agent.riskLevel.code;
  if (riskLevelCode === 'R3' || riskLevelCode === 'R4') {
    return NextResponse.json(
      err(
        'AGENT_BLOCKED',
        `R3/R4 agents are not available for download in V0.5B. This agent is risk level ${riskLevelCode}.`,
      ),
      { status: 403 },
    );
  }

  // 6. Check disk availability
  const downloadResult = checkDownloadAvailability(
    grant.packagePath,
    riskLevelCode,
  );

  if (!downloadResult.success) {
    return NextResponse.json(
      err('RUNTIME_MOCK_ONLY', downloadResult.error || 'Download availability check failed.'),
      { status: 500 },
    );
  }

  // 7. Generate manifest if files exist
  let manifest: ReturnType<typeof generateDownloadManifest>['manifest'] | null = null;
  if (downloadResult.exists) {
    manifest = generateDownloadManifest(
      grant.id,
      grant.packagePath,
      grant.agent.name,
    ).manifest;
  }

  // 8. Record DownloadEvent
  await prisma.downloadEvent.create({
    data: {
      downloadGrantId: grant.id,
      purchaseId: grant.purchaseId,
      userId: grant.userId,
      agentId: grant.agentId,
      packagePath: grant.packagePath,
      status: downloadResult.exists ? 'DOWNLOADED' : 'PREVIEWED',
      ipAddressMock: request.headers.get('x-forwarded-for') || '127.0.0.1',
      userAgentMock: request.headers.get('user-agent') || null,
    },
  });

  // 9. Return unified envelope
  return NextResponse.json(
    ok({
      grantId: grant.id,
      agentName: grant.agent.name,
      riskLevel: riskLevelCode,
      packagePath: grant.packagePath,
      exists: downloadResult.exists,
      artifacts: downloadResult.artifacts ?? [],
      manifest,
    }),
  );
}
