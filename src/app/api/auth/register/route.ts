import { NextResponse } from 'next/server';
import { authenticateMember } from '@/lib/auth/auth';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const email = typeof body?.email === 'string' ? body.email : 'membro@demo.local';
  const password = typeof body?.password === 'string' ? body.password : 'demo123';
  const name = typeof body?.name === 'string' ? body.name : 'Novo Membro Demo';

  const result = await authenticateMember(email, password);
  return NextResponse.json({
    success: true,
    mode: 'demo-mock',
    user: {
      ...result.user,
      name,
    },
    token: result.token,
  });
}
