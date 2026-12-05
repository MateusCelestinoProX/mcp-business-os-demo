import { NextResponse } from 'next/server';
import rawArticles from '@/data/articles.json';

export const dynamic = 'force-dynamic';

let demoArticles: any[] = Array.isArray(rawArticles) ? [...rawArticles] : [];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q')?.toLowerCase().trim();
  const category = searchParams.get('category')?.toLowerCase().trim();

  let list = demoArticles.map((a: any) => ({
    ...a,
    coverUrl: a.coverUrl || a.coverImage || '/assets/hero_cover.webp',
    coverImage: a.coverImage || a.coverUrl || '/assets/hero_cover.webp',
  }));

  if (q) {
    list = list.filter(
      (a: any) =>
        a.title?.toLowerCase().includes(q) ||
        a.excerpt?.toLowerCase().includes(q) ||
        a.category?.toLowerCase().includes(q)
    );
  }

  if (category && category !== 'all' && category !== 'todos') {
    list = list.filter((a: any) => a.category?.toLowerCase() === category);
  }

  return NextResponse.json({
    success: true,
    articles: list,
    total: list.length,
    mode: 'demo-mock',
  });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const newArticle = {
    id: `art-demo-${Date.now()}`,
    slug: body.slug || `artigo-demo-${Date.now()}`,
    title: body.title || 'Novo Artigo Demo',
    excerpt: body.excerpt || '',
    content: body.content || '',
    category: body.category || 'Automação',
    coverUrl: body.coverUrl || '/assets/recursos_cover.webp',
    coverImage: body.coverUrl || '/assets/recursos_cover.webp',
    author: body.author || 'Mateus Celestino',
    published: true,
    createdAt: new Date().toISOString(),
  };
  demoArticles.unshift(newArticle);
  return NextResponse.json({ success: true, article: newArticle, mode: 'demo-mock' }, { status: 201 });
}

export async function PUT(request: Request) {
  const body = await request.json().catch(() => ({}));
  return NextResponse.json({ success: true, article: body, mode: 'demo-mock' });
}

export async function DELETE() {
  return NextResponse.json({ success: true, mode: 'demo-mock' });
}
