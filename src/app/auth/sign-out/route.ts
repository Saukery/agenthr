import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const token = cookies().get('agenthr_session')?.value;
  if (token) {
    try { await prisma.session.deleteMany({ where: { token } }); } catch {}
  }
  const resp = NextResponse.redirect(new URL('/auth/sign-in', process.env.AGENTHR_BASE_URL || 'http://127.0.0.1:3100'));
  resp.cookies.delete('agenthr_session');
  return resp;
}
