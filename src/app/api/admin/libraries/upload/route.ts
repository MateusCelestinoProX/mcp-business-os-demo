import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST() {
  return NextResponse.json({
    success: true,
    mode: 'demo-mock',
    message: 'Upload simulado com sucesso na instância de demonstração.',
    url: '/assets/recursos_cover.webp',
  });
}
