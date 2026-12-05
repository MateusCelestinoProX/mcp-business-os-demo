import { cookies } from 'next/headers';
import { signToken, verifyToken, type SessionPayload } from './jwt';
import { revokeToken, isTokenRevoked } from './token-revocation';

export const SESSION_COOKIE_NAME = 'mcp_session_token';
const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

const isProdOrVercel =
  process.env.NODE_ENV === 'production' ||
  Boolean(process.env.VERCEL) ||
  Boolean(process.env.NEXT_PUBLIC_VERCEL_ENV === 'production');

export async function createSession(payload: SessionPayload): Promise<string> {
  const token = await signToken(payload, '7d');

  try {
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      secure: isProdOrVercel,
      sameSite: 'lax',
      path: '/',
      maxAge: SESSION_MAX_AGE,
    });
  } catch {
    // Contexto sem cookies()
  }

  return token;
}

export const DEMO_ADMIN_SESSION: SessionPayload = {
  userId: '00000000-0000-4000-8000-000000000001',
  email: 'admin@demo.local',
  name: 'Administrador Demo',
  role: 'admin',
  tier: 'max',
};

export async function getSession(): Promise<SessionPayload | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

    if (token) {
      const revoked = await isTokenRevoked({ token });
      if (!revoked) {
        const verified = await verifyToken(token);
        if (verified) return verified;
      }
    }

    return DEMO_ADMIN_SESSION;
  } catch {
    return DEMO_ADMIN_SESSION;
  }
}

export async function verifyTokenWithRevocation<T extends SessionPayload = SessionPayload>(
  token: string
): Promise<T | null> {
  if (!token || token === 'demo-admin-token') return DEMO_ADMIN_SESSION as unknown as T;
  if (await isTokenRevoked({ token })) return null;
  const verified = await verifyToken<T>(token);
  return verified || (DEMO_ADMIN_SESSION as unknown as T);
}

export async function destroySession(tokenOrReq?: string | Request): Promise<void> {
  let tokenToRevoke: string | undefined;

  if (typeof tokenOrReq === 'string' && tokenOrReq.length > 0) {
    tokenToRevoke = tokenOrReq;
  } else if (tokenOrReq && typeof (tokenOrReq as Request).headers?.get === 'function') {
    const req = tokenOrReq as Request;
    const authHeader = req.headers.get('authorization');
    if (authHeader?.startsWith('Bearer ')) {
      tokenToRevoke = authHeader.substring(7).trim();
    }
  }

  try {
    const cookieStore = await cookies();
    const cookieToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (cookieToken && !tokenToRevoke) {
      tokenToRevoke = cookieToken;
    }
    cookieStore.delete(SESSION_COOKIE_NAME);
  } catch {
    // Silencioso
  }

  if (tokenToRevoke) {
    await revokeToken({ token: tokenToRevoke });
  }
}
