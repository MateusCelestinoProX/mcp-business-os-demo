import { NextResponse } from 'next/server';
import defaultBannersData from '@/data/banners.json';

export const dynamic = 'force-static';

export async function GET() {
  const banners = Array.isArray(defaultBannersData)
    ? defaultBannersData
    : (defaultBannersData as any)?.banners || [];

  return NextResponse.json({
    success: true,
    banners,
    mode: 'demo-mock',
  });
}
