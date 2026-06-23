import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const lang = searchParams.get('lang') || 'en';
  const resp = NextResponse.redirect(request.headers.get('referer') || '/');
  resp.cookies.set('lang', lang, { path: '/', maxAge: 31536000 });
  return resp;
}
