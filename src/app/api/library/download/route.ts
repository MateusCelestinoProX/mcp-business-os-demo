import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const fileName = searchParams.get('file') || 'mcp-demo-resource.json';

  const demoPayload = JSON.stringify(
    {
      name: fileName,
      mode: 'demo-mock',
      message: 'Download simulado na instância de demonstração do MCP Business OS.',
      generatedAt: new Date().toISOString(),
    },
    null,
    2
  );

  return new NextResponse(demoPayload, {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Disposition': `attachment; filename="${fileName.replace(/[^a-zA-Z0-9._-]/g, '_')}"`,
    },
  });
}
