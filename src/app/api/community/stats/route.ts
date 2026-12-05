import { NextResponse } from 'next/server';

export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json({
    success: true,
    members: 142,
    prompts: 38,
    posts: 64,
    comments: 215,
    mode: 'demo-mock',
  });
}
