import { NextResponse } from 'next/server';
import defaultBannersData from '@/data/banners.json';

export const dynamic = 'force-dynamic';

let inMemoryBanners: any[] = Array.isArray(defaultBannersData)
  ? defaultBannersData
  : (defaultBannersData as any)?.banners || [];

export async function GET() {
  return NextResponse.json({
    success: true,
    banners: inMemoryBanners,
    mode: 'demo-mock',
  });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (Array.isArray(body?.banners)) {
    inMemoryBanners = body.banners;
  }
  return NextResponse.json({
    success: true,
    banners: inMemoryBanners,
    mode: 'demo-mock',
    message: 'Banners atualizados em sessão demo.',
  });
}

export async function PUT(req: Request) {
  return POST(req);
}

export async function DELETE() {
  return NextResponse.json({ success: true, mode: 'demo-mock' });
}
