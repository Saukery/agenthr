'use server';

import { prisma } from '@/lib/prisma';
import { verifyPassword } from '@/lib/local-auth';
import { createUserSession } from '@/lib/auth-session';
import { redirect } from 'next/navigation';

export async function signInAction(formData: FormData) {
  const email = (formData.get('email') as string || '').trim();
  const password = (formData.get('password') as string || '').trim();

  if (!email || !password) {
    return { error: 'Email and password are required.' };
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !user.passwordHash) {
    return { error: 'Invalid email or password. / 邮箱或密码错误。' };
  }

  if (!verifyPassword(password, user.passwordHash)) {
    return { error: 'Invalid email or password. / 邮箱或密码错误。' };
  }

  await createUserSession(user.id);
  redirect('/account');
}

export async function demoSignInAction() {
  // Find or create demo user
  let user = await prisma.user.findUnique({ where: { email: 'demo@agenthr.dev' } });
  if (!user) {
    user = await prisma.user.create({
      data: {
        email: 'demo@agenthr.dev',
        name: '演示用户',
        role: 'BUYER',
        userType: 'BUYER',
      },
    });
  }
  await createUserSession(user.id);
  redirect('/account');
}
