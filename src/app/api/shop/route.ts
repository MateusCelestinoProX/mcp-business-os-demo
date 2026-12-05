import { NextResponse } from 'next/server';
import siteData from '@/data/siteData.json';

export const dynamic = 'force-static';

export async function GET() {
  const configData = {
    shop: {
      hero: {
        welcome: 'SEJA BEM-VINDO AO SHOP & CATÁLOGO DEMO',
        tagline: 'SEU CATÁLOGO PROFISSIONAL DE PRODUTOS E SERVIÇOS DIGITAIS DE ALTA PERFORMANCE.',
        artImages: [
          '/assets/notion/shop/hero_art.png',
          '/assets/hero_cover.webp',
        ],
      },
      produtos: siteData.shop?.produtos || [],
      servicos: siteData.shop?.servicos || [],
    },
  };

  return NextResponse.json(
    {
      success: true,
      source: 'demo_static',
      config: configData,
      data: configData,
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    }
  );
}
