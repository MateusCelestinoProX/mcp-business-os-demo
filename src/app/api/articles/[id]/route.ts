import { NextResponse } from 'next/server';
import rawArticles from '@/data/articles.json';

export const dynamic = 'force-dynamic';

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const list = Array.isArray(rawArticles) ? rawArticles : [];
  const found = list.find((a: any) => a.id === id || a.slug === id) || list[0];

  if (!found) {
    return NextResponse.json({ success: false, error: 'Artigo não encontrado.' }, { status: 404 });
  }

  return NextResponse.json({
    success: true,
    article: {
      ...found,
      coverUrl: (found as any).coverUrl || (found as any).coverImage || '/assets/hero_cover.webp',
    },
    mode: 'demo-mock',
  });
}

export async function PATCH(request: Request) {
  const body = await request.json().catch(() => ({}));
  return NextResponse.json({ success: true, article: body, mode: 'demo-mock' });
}

export async function DELETE() {
  return NextResponse.json({ success: true, mode: 'demo-mock' });
}
