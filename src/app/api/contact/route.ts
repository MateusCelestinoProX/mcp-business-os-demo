import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  return NextResponse.json(
    {
      success: true,
      mode: 'demo-mock',
      message: 'Mensagem recebida em modo demonstração!',
      data: {
        id: `contact-demo-${Date.now()}`,
        name: body?.name || 'Visitante Demo',
        email: body?.email || 'demo@local.dev',
      },
    },
    { status: 201 }
  );
}
