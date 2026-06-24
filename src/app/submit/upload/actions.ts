'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { validateAgentPackage } from '@/lib/package-validator';
import { resolveSamplePath, getSampleMeta } from '@/lib/submission-samples';
import * as fs from 'fs';
import * as path from 'path';
import * as yaml from 'yaml';

export async function submitForReview(formData: FormData) {
  const slug = formData.get('slug') as string;
  if (!slug) {
    throw new Error('Missing package slug');
  }

  const pkgPath = resolveSamplePath(slug);
  if (!pkgPath) {
    throw new Error(`Invalid package slug: "${slug}"`);
  }

  // Validate the package
  const result = validateAgentPackage(pkgPath);

  // Read agent.yaml as manifest JSON (store as JSON string)
  const manifestPath = path.join(pkgPath, 'agent.yaml');
  let manifest = '{}';
  try {
    const raw = fs.readFileSync(manifestPath, 'utf-8');
    // Store as JSON by parsing and re-stringifying to normalize
    const parsed = yaml.parse(raw);
    manifest = JSON.stringify(parsed);
  } catch (e) {
    manifest = JSON.stringify({ error: `Failed to read agent.yaml: ${(e as Error).message}` });
  }

  const meta = getSampleMeta(slug);

  // Determine initial status: pass → NEEDS_REVIEW, fail → DRAFT
  const status = result.pass ? 'NEEDS_REVIEW' : 'DRAFT';
  const riskLevel = meta?.riskLevel || 'R1';

  // For mock purposes, always create a new submission
  await prisma.agentSubmission.create({
    data: {
      title: meta?.name || slug,
      creatorId: 'dev_001', // mock creator — hardcoded for local demo
      packagePath: pkgPath,
      manifestJson: manifest,
      status,
      riskLevel,
      validationSummaryJson: JSON.stringify(result),
    },
  });

  revalidatePath('/admin/submissions');
  revalidatePath('/agents');
}
