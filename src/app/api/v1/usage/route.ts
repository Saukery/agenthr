import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Check Authorization header
  const authHeader = request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer aghr_mock_')) {
    return NextResponse.json(
      { error: 'Unauthorized. Use Authorization: Bearer aghr_mock_xxx' },
      { status: 401, headers: { 'X-AgentHR-Mock': 'true' } },
    );
  }

  // Mock usage data — no real billing
  return NextResponse.json(
    {
      balanceCents: 5000,
      currency: 'CNY',
      monthlyRuns: 100,
      usedRuns: 23,
      remainingRuns: 77,
      recentLogs: [],
      mock: true,
    },
    { headers: { 'X-AgentHR-Mock': 'true' } },
  );
}
