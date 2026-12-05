import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({
    success: true,
    received: true,
    mode: 'demo-mock',
  });
}

export async function GET() {
  return NextResponse.json({
    success: true,
    status: 'active',
    mode: 'demo-mock',
  });
}
