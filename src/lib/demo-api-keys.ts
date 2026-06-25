export const DEMO_API_KEYS = [
  { id: 'key_001', prefix: 'aghr_mock_', hash: 'xxxx_alpha', label: 'Default Demo Key', status: 'ACTIVE', scopes: ['read', 'run'], created: '2026-06-25' },
  { id: 'key_002', prefix: 'aghr_mock_', hash: 'xxxx_beta', label: 'Test Key', status: 'ACTIVE', scopes: ['read'], created: '2026-06-26' },
];

export const DEMO_USAGE = {
  totalCalls: 247,
  succeededCalls: 238,
  failedCalls: 9,
  recentCalls: [
    { timestamp: '2026-06-26T10:30Z', agent: 'contract-risk-summarizer', status: 'succeeded' as const, costCents: 15 },
    { timestamp: '2026-06-26T09:15Z', agent: 'meeting-notes-action-agent', status: 'succeeded' as const, costCents: 12 },
    { timestamp: '2026-06-25T16:45Z', agent: 'customer-ticket-router', status: 'failed' as const, costCents: 0 },
  ],
};
