import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const DEMO_LEADS = [
  {
    id: 'lead-demo-01',
    name: 'Lucas Silva (Demo)',
    email: 'lucas@empresa-demo.com',
    whatsapp: '+55 11 99999-1111',
    company: 'TechFlow Automação',
    serviceInterest: 'Agentes Autônomos de IA',
    status: 'qualified',
    source: 'meta',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
  {
    id: 'lead-demo-02',
    name: 'Mariana Costa (Demo)',
    email: 'mariana@studio-demo.com',
    whatsapp: '+55 21 98888-2222',
    company: 'Studio Criativo Digital',
    serviceInterest: 'Plataforma Business OS',
    status: 'new',
    source: 'organic',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

export async function GET() {
  return NextResponse.json({
    success: true,
    leads: DEMO_LEADS,
    total: DEMO_LEADS.length,
    mode: 'demo-mock',
  });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  return NextResponse.json(
    {
      success: true,
      mode: 'demo-mock',
      message: 'Lead simulado registrado com sucesso na demo.',
      lead: {
        id: `lead-demo-${Date.now()}`,
        name: body?.name || 'Visitante Demo',
        email: body?.email || 'demo@local.dev',
        status: 'new',
        source: body?.source || 'organic',
        createdAt: new Date().toISOString(),
      },
    },
    { status: 201 }
  );
}

export async function PATCH() {
  return NextResponse.json({ success: true, mode: 'demo-mock' });
}

export async function DELETE() {
  return NextResponse.json({ success: true, mode: 'demo-mock' });
}
