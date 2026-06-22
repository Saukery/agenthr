import { NextResponse } from 'next/server';
import { ok, err, validateMockAuth } from '@/lib/runtime-api';

export async function GET(request: Request) {
  if (!validateMockAuth(request)) {
    return NextResponse.json(err('UNAUTHORIZED', 'Missing or invalid Authorization header. Use: Bearer aghr_mock_xxx'), { status: 401 });
  }

  return NextResponse.json(ok({
    balanceCents: 50000,
    currency: 'CNY',
    monthlyIncludedRuns: 1000,
    usedRunsThisMonth: 47,
    remainingRuns: 953,
    plan: 'Pro',
    recentLogs: [
      { eventType: 'agent_call', amountCents: 15, createdAt: new Date().toISOString() },
      { eventType: 'agent_call', amountCents: 30, createdAt: new Date(Date.now() - 3600000).toISOString() },
      { eventType: 'agent_search', amountCents: 0, createdAt: new Date(Date.now() - 7200000).toISOString() },
    ],
  }));
}
