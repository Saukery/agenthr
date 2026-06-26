import { getCurrentUser } from './auth-session';

export interface AdminAccess {
  role: string;
  isDemo: boolean;
}

export async function getAdminAccess(): Promise<AdminAccess | null> {
  if (process.env.AGENTHR_DEMO_ADMIN_ENABLED === 'true') {
    return { role: 'ADMIN', isDemo: true };
  }
  const user = await getCurrentUser();
  if (user && user.role === 'ADMIN') {
    return { role: 'ADMIN', isDemo: false };
  }
  return null;
}
