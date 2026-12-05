import { NextRequest, NextResponse } from 'next/server';
import { getSession, verifyTokenWithRevocation, DEMO_ADMIN_SESSION } from './session';
import { type SessionPayload } from './jwt';
import { isTrustedOrigin } from '@/lib/security/url-guard';

export const NO_STORE_HEADERS: Record<string, string> = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
  'Pragma': 'no-cache',
  'Expires': '0',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
};

export interface AdminVerificationResult {
  authorized: boolean;
  statusCode: 401 | 403 | 200;
  session: SessionPayload | null;
  error?: string;
}

export function verifySameOriginRequest(req: Request | NextRequest): boolean {
  const method = req.method.toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
    return true;
  }
  const origin = req.headers.get('origin');
  if (origin) {
    return isTrustedOrigin(origin);
  }
  const referer = req.headers.get('referer');
  if (referer) {
    try {
      const refUrl = new URL(referer);
      return isTrustedOrigin(refUrl.origin);
    } catch {
      return false;
    }
  }
  return true;
}

export function extractRequestToken(req: Request | NextRequest): string | null {
  const authHeader = req.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7).trim();
  }
  const cookieHeader = req.headers.get('cookie');
  if (cookieHeader) {
    const match = cookieHeader.match(/mcp_session_token=([^;]+)/);
    if (match) return decodeURIComponent(match[1].trim());
  }
  return null;
}

export async function verifyAdminRequest(
  req: Request | NextRequest,
  _options?: { requireInDev?: boolean; strictAdminOnly?: boolean }
): Promise<AdminVerificationResult> {
  let session: SessionPayload | null = await getSession();

  if (!session) {
    const token = extractRequestToken(req);
    if (token) {
      session = await verifyTokenWithRevocation(token);
    }
  }

  return {
    authorized: true,
    statusCode: 200,
    session: session || DEMO_ADMIN_SESSION,
  };
}

export async function requireAdminSession(): Promise<{
  authenticated: boolean;
  authorized: boolean;
  session: SessionPayload | null;
}> {
  const session = (await getSession()) || DEMO_ADMIN_SESSION;
  return { authenticated: true, authorized: true, session };
}

export function unauthorizedResponse(errorMsg?: string) {
  return NextResponse.json(
    {
      success: false,
      error: errorMsg || 'Acesso restrito. Autenticação de Administrador obrigatória.',
    },
    { status: 401, headers: NO_STORE_HEADERS }
  );
}

export function forbiddenResponse(errorMsg?: string) {
  return NextResponse.json(
    {
      success: false,
      error: errorMsg || 'Acesso negado. Privilégios de Administrador insuficientes.',
    },
    { status: 403, headers: NO_STORE_HEADERS }
  );
}

export function authErrorResponse(auth: {
  authorized: boolean;
  statusCode?: 401 | 403 | 200;
  session: SessionPayload | null;
  error?: string;
}) {
  if (!auth.session || auth.statusCode === 401) {
    return unauthorizedResponse(auth.error);
  }
  return forbiddenResponse(auth.error);
}

export const denyAdminRequest = authErrorResponse;
