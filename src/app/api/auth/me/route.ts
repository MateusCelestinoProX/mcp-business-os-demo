import { NextResponse } from 'next/server';
import { getSession, DEMO_ADMIN_SESSION } from '@/lib/auth/session';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = (await getSession()) || DEMO_ADMIN_SESSION;
  return NextResponse.json({
    authenticated: true,
    user: {
      id: session.userId,
      email: session.email,
      name: session.name,
      role: session.role || 'admin',
      tier: session.tier || 'max',
      avatar: '/assets/site_icon.webp',
    },
    mode: 'demo-mock',
  });
}
