'use server';

import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/local-auth';
import { createUserSession } from '@/lib/auth-session';
import { redirect } from 'next/navigation';

export async function registerAction(formData: FormData) {
  const email = (formData.get('email') as string || '').trim();
  const password = (formData.get('password') as string || '').trim();
  const name = (formData.get('name') as string || '').trim();
  const userType = (formData.get('userType') as string || 'BUYER').trim();

  if (!email || !password) {
    return { error: 'Email and password are required. / 邮箱和密码为必填。' };
  }
  if (password.length < 6) {
    return { error: 'Password must be at least 6 characters. / 密码至少6个字符。' };
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { error: 'Email already registered. / 该邮箱已注册。' };
  }

  const user = await prisma.user.create({
    data: {
      email,
      name: name || email.split('@')[0],
      passwordHash: hashPassword(password),
      role: 'BUYER',
      userType: userType || 'BUYER',
    },
  });

  const token = await createUserSession(user.id);
  // Redirect will throw — ok in server action
  redirect('/account');
}
