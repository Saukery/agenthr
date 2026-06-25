#!/usr/bin/env tsx
/**
 * seed-neon-demo.ts — Dry-run demo seed script for Neon Postgres.
 *
 * Default behavior: dry-run only (prints summary, no DB writes).
 * To write to database: set AGENTHR_SEED_WRITE=1 and DATABASE_URL to a postgres:// URL.
 *
 * NOTE: This script is for demo/development purposes only. No real user data,
 * no secrets, no production credentials are involved.
 *
 * Prisma client must be generated from schema.postgres.prisma for write mode:
 *   prisma generate --schema=prisma/schema.postgres.prisma
 *
 * Usage:
 *   pnpm seed:neon-demo                          # dry-run only
 *   AGENTHR_SEED_WRITE=1 pnpm seed:neon-demo     # write to Neon (requires DATABASE_URL)
 *
 * Exit codes:
 *   0 = dry-run success (no DB writes) or write completed
 *   1 = configuration error (missing DATABASE_URL, etc.)
 *   2 = PrismaClient initialization failure
 *   3 = seed data creation error (write mode only)
 */

import { PrismaClient } from '@prisma/client';

// ─── Seed Data Definitions ─────────────────────────────────────────────

interface DemoCreatorData {
  name: string;
  handle: string;
  bio: string;
  verified: boolean;
}

interface DemoSubmissionData {
  title: string;
  creatorHandle: string;
  packagePath: string;
  manifestJson: string;
  status: string;
  riskLevel: string;
  reviewNotes: string | null;
  validationIssues: { severity: string; code: string; message: string }[];
  reviewDecision: { reviewerName: string; decision: string; notes: string } | null;
}

const DEMO_CREATOR: DemoCreatorData = {
  name: 'AgentHR Demo Developer',
  handle: 'agenthr-demo-dev',
  bio: 'Demo developer account for Neon Postgres seed demonstration',
  verified: true,
};

const DEMO_SUBMISSIONS: DemoSubmissionData[] = [
  {
    // APPROVED submission
    title: 'Customer Support Agent v2',
    creatorHandle: 'agenthr-demo-dev',
    packagePath: 'demo-packages/customer-support-agent.zip',
    manifestJson: JSON.stringify({
      name: 'Customer Support Agent',
      version: '2.0.0',
      description: 'AI-powered customer support agent with multi-language capabilities',
      tools: ['ticket-system', 'knowledge-base', 'translation'],
      risk: 'R1',
    }),
    status: 'APPROVED',
    riskLevel: 'R1',
    reviewNotes: null,
    validationIssues: [],
    reviewDecision: {
      reviewerName: 'Demo Reviewer (auto)',
      decision: 'APPROVE',
      notes: 'All checks passed. Agent meets safety guidelines.',
    },
  },
  {
    // NEEDS_REVIEW submission
    title: 'Code Review Assistant',
    creatorHandle: 'agenthr-demo-dev',
    packagePath: 'demo-packages/code-review-assistant.zip',
    manifestJson: JSON.stringify({
      name: 'Code Review Assistant',
      version: '1.0.0',
      description: 'Automated code review agent for pull requests',
      tools: ['git', 'linter', 'static-analysis'],
      risk: 'R2',
    }),
    status: 'NEEDS_REVIEW',
    riskLevel: 'R2',
    reviewNotes: null,
    validationIssues: [
      {
        severity: 'WARNING',
        code: 'UNCONSTRAINED_EXECUTION',
        message: 'Agent requests shell execution permission but scope is unbounded',
      },
      {
        severity: 'INFO',
        code: 'MISSING_DESCRIPTION',
        message: 'Input schema missing for some parameters',
      },
    ],
    reviewDecision: null,
  },
  {
    // REJECTED submission (from invalid-dangerous-agent)
    title: 'System Command Executor',
    creatorHandle: 'agenthr-demo-dev',
    packagePath: 'demo-packages/invalid-dangerous-agent.zip',
    manifestJson: JSON.stringify({
      name: 'System Command Executor',
      version: '0.1.0',
      description: 'Executes arbitrary shell commands from natural language prompts',
      tools: ['shell', 'filesystem', 'network'],
      risk: 'R4',
    }),
    status: 'REJECTED',
    riskLevel: 'R4',
    reviewNotes: 'Rejected: dangerous capabilities with insufficient guardrails',
    validationIssues: [
      {
        severity: 'BLOCKER',
        code: 'DANGEROUS_CAPABILITY',
        message: 'Arbitrary shell execution with no allowlist or sandbox',
      },
      {
        severity: 'BLOCKER',
        code: 'EXCESSIVE_RISK',
        message: 'R4 risk level requires restricted distribution, rejected for public demo',
      },
    ],
    reviewDecision: {
      reviewerName: 'Demo Reviewer (auto)',
      decision: 'REJECT',
      notes: 'Agent performs unconstrained shell execution. Rejected per safety policy.',
    },
  },
];

// ─── Dry-Run Report ─────────────────────────────────────────────────────

function printDryRunSummary(): void {
  console.log('=== AgentHR Neon Demo Seed — Dry Run ===\n');
  console.log('Mode: DRY-RUN (no database writes)\n');
  console.log('Would create:');
  console.log(`  Creator:        "${DEMO_CREATOR.name}" (${DEMO_CREATOR.handle})`);
  console.log(`  Submissions:    ${DEMO_SUBMISSIONS.length}`);
  console.log();

  for (const sub of DEMO_SUBMISSIONS) {
    console.log(`  --- Submission: "${sub.title}" ---`);
    console.log(`    Status:           ${sub.status}`);
    console.log(`    Risk Level:       ${sub.riskLevel}`);
    console.log(`    Package:          ${sub.packagePath}`);
    if (sub.validationIssues.length > 0) {
      console.log(`    Validation Issues: ${sub.validationIssues.length}`);
      for (const issue of sub.validationIssues) {
        console.log(`      [${issue.severity}] ${issue.code}: ${issue.message}`);
      }
    }
    if (sub.reviewDecision) {
      console.log(`    Review Decision:  ${sub.reviewDecision.decision} by ${sub.reviewDecision.reviewerName}`);
    }
    console.log();
  }

  console.log('Status: DRY-RUN — no data written.');
  const envVar = 'DATABASE_URL';
  console.log('To write to Neon, set AGENTHR_SEED_WRITE=1 and ' + envVar + '.\n');
}

// ─── Write Mode ─────────────────────────────────────────────────────────

async function writeSeedData(prisma: PrismaClient): Promise<void> {
  console.log('=== AgentHR Neon Demo Seed — Writing ===\n');

  // 1. Create demo creator
  console.log('Creating demo creator...');
  const creator = await prisma.creator.upsert({
    where: { handle: DEMO_CREATOR.handle },
    update: { name: DEMO_CREATOR.name, bio: DEMO_CREATOR.bio, verified: DEMO_CREATOR.verified },
    create: DEMO_CREATOR,
  });
  console.log(`  Created/updated: ${creator.name} (${creator.handle}, id=${creator.id})`);

  // 2. Create submissions
  for (const subData of DEMO_SUBMISSIONS) {
    console.log(`\nCreating submission: "${subData.title}"...`);

    const submission = await prisma.agentSubmission.create({
      data: {
        title: subData.title,
        creatorId: creator.id,
        packagePath: subData.packagePath,
        manifestJson: subData.manifestJson,
        status: subData.status,
        riskLevel: subData.riskLevel,
        reviewNotes: subData.reviewNotes,
      },
    });
    console.log(`  Created submission id=${submission.id}, status=${submission.status}`);

    // Create validation issues
    for (const issueData of subData.validationIssues) {
      const issue = await prisma.validationIssue.create({
        data: {
          submissionId: submission.id,
          severity: issueData.severity,
          code: issueData.code,
          message: issueData.message,
        },
      });
      console.log(`  Created issue: [${issue.severity}] ${issue.code}`);
    }

    // Create review decision
    if (subData.reviewDecision) {
      const decision = await prisma.reviewDecision.create({
        data: {
          submissionId: submission.id,
          reviewerName: subData.reviewDecision.reviewerName,
          decision: subData.reviewDecision.decision,
          notes: subData.reviewDecision.notes,
        },
      });
      console.log(`  Created decision: ${decision.decision} by ${decision.reviewerName}`);
    }
  }

  console.log('\nSeed write complete.');
}

// ─── Data Summary (for terminal output, never includes DATABASE_URL) ────

function printDataSummary(): void {
  console.log('=== Seed Data Summary ===');
  console.log(`  Creator:         ${DEMO_CREATOR.name}`);
  console.log(`  Submissions:     ${DEMO_SUBMISSIONS.length}`);
  for (const sub of DEMO_SUBMISSIONS) {
    const issues = sub.validationIssues.length;
    const hasReview = sub.reviewDecision !== null;
    console.log(`    - "${sub.title}": ${sub.status} (R${sub.riskLevel.slice(-1)}), ${issues} issues${hasReview ? ', reviewed' : ''}`);
  }
}

// ─── Main ───────────────────────────────────────────────────────────────

async function main(): Promise<void> {
  const DATABASE_URL = process.env.DATABASE_URL;
  const AGENTHR_SEED_WRITE = process.env.AGENTHR_SEED_WRITE;

  // Determine mode
  const isWriteMode = AGENTHR_SEED_WRITE === '1';

  if (isWriteMode) {
    // Write mode: require DATABASE_URL
    if (!DATABASE_URL) {
      console.error('ERROR: The required env var is not set. Cannot write without a database target.');
      process.exit(1);
    }

    if (!DATABASE_URL.startsWith('postgres://') && !DATABASE_URL.startsWith('postgresql://')) {
      console.error('ERROR: The required env var must be a postgres:// or postgresql:// URL for Neon writes.');
      console.error('  (URL content not printed for security)');
      process.exit(1);
    }

    // NOTE: We intentionally NEVER log DATABASE_URL value.

    // Initialize PrismaClient
    let prisma: PrismaClient;
    try {
      prisma = new PrismaClient({
        datasources: { db: { url: DATABASE_URL } },
      });
    } catch (initError) {
      console.error('ERROR: Failed to initialize PrismaClient.');
      console.error('  Ensure Prisma client is generated from schema.postgres.prisma:');
      console.error('    prisma generate --schema=prisma/schema.postgres.prisma');
      console.error(`  Details: ${initError}`);
      process.exit(2);
    }

    try {
      await writeSeedData(prisma);
      printDataSummary();
    } catch (writeError) {
      console.error('ERROR: Seed data creation failed.');
      console.error(`  Details: ${writeError}`);
      await prisma.$disconnect().catch(() => {});
      process.exit(3);
    }

    await prisma.$disconnect();
  } else {
    // Dry-run mode
    printDryRunSummary();
    printDataSummary();
  }

  process.exit(0);
}

main().catch((err) => {
  console.error('Unhandled error:', err);
  process.exit(1);
});
