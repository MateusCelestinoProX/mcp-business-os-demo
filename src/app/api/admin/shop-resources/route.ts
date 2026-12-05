import { NextResponse } from 'next/server';
import siteData from '@/data/siteData.json';

export const dynamic = 'force-dynamic';

let demoConfig: any = {
  shop: {
    hero: {
      welcome: 'SEJA BEM-VINDO AO SHOP & CATÁLOGO DEMO',
      tagline: 'SEU CATÁLOGO PROFISSIONAL DE PRODUTOS E SERVIÇOS DIGITAIS DE ALTA PERFORMANCE.',
      artImages: ['/assets/notion/shop/hero_art.png', '/assets/hero_cover.webp'],
      artImage: '/assets/notion/shop/hero_art.png',
    },
    produtos: siteData.shop?.produtos || [],
    servicos: siteData.shop?.servicos || [],
  },
};

export async function GET() {
  return NextResponse.json({
    success: true,
    config: demoConfig,
    data: demoConfig,
    mode: 'demo-mock',
  });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (body && typeof body === 'object') {
    demoConfig = body.config || body.data || { ...demoConfig, ...body };
  }
  return NextResponse.json({
    success: true,
    config: demoConfig,
    data: demoConfig,
    mode: 'demo-mock',
    message: 'Configuração atualizada em memória (Demo).',
  });
}

export async function PUT(req: Request) {
  return POST(req);
}
