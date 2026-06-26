import { cookies } from 'next/headers';
import { prisma } from './prisma';
import crypto from 'crypto';

const COOKIE_NAME = 'agenthr_session';
const DEMO_USER_ID = 'demo_user_001';

export function createSessionToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

export async function createUserSession(userId: string): Promise<string> {
  const token = createSessionToken();
  await prisma.session.create({
    data: {
      userId,
      token,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });
  return token;
}

export async function clearUserSession(): Promise<void> {
  const token = cookies().get(COOKIE_NAME)?.value;
  if (token) {
    try { await prisma.session.deleteMany({ where: { token } }); } catch {}
  }
}

export async function getCurrentUser() {
  try {
    const token = cookies().get(COOKIE_NAME)?.value;
    if (!token) return null;
    const session = await prisma.session.findUnique({
      where: { token },
      include: { user: true },
    });
    if (!session || session.expiresAt < new Date()) return null;
    return session.user;
  } catch {
    return null;
  }
}

export async function requireAdminUser() {
  const user = await getCurrentUser();
  const demoAdmin = process.env.AGENTHR_DEMO_ADMIN_ENABLED === 'true';
  if (demoAdmin) return { role: 'ADMIN', isDemo: true };
  if (user && user.role === 'ADMIN') return user;
  return null;
}
