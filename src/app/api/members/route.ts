import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const DEMO_MEMBERS = [
  {
    id: 'mem-demo-01',
    name: 'Mateus Celestino',
    email: 'admin@demo.local',
    tier: 'max',
    status: 'active',
    lastLogin: new Date().toISOString(),
    createdAt: new Date(Date.now() - 86400000 * 30).toISOString(),
  },
  {
    id: 'mem-demo-02',
    name: 'Visitante VIP Demo',
    email: 'vip@demo.local',
    tier: 'pro',
    status: 'active',
    lastLogin: new Date().toISOString(),
    createdAt: new Date(Date.now() - 86400000 * 12).toISOString(),
  },
  {
    id: 'mem-demo-03',
    name: 'Agência Parceira Demo',
    email: 'agencia@demo.local',
    tier: 'starter',
    status: 'active',
    lastLogin: new Date(Date.now() - 86400000 * 2).toISOString(),
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
];

export async function GET() {
  return NextResponse.json({
    success: true,
    members: DEMO_MEMBERS,
    total: DEMO_MEMBERS.length,
    mode: 'demo-mock',
  });
}
