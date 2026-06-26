export const DEMO_USER = {
  id: 'demo_user_001',
  nameEn: 'Demo User',
  nameZh: '演示用户',
  email: 'demo@agenthr.dev',
  userType: 'buyer_developer' as const, // buyer | developer | enterprise
  registeredAt: '2026-06-25',
  subscriptions: { buyers: true, developers: true, enterprise: false },
};
