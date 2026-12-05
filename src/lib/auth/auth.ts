import crypto from 'node:crypto';
import { type SessionPayload } from './jwt';
import { createSession } from './session';

/**
 * Autenticação Fake/Serverless para Instância Demo (sem bcryptjs / sem banco)
 */

export async function hashPassword(password: string): Promise<string> {
  return crypto.createHash('sha256').update(password).digest('hex');
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  if (!password || !hash) return false;
  const computed = await hashPassword(password);
  return computed === hash;
}

export async function authenticateAdmin(
  email: string,
  plainPassword: string
): Promise<{
  success: boolean;
  user?: { id: string; email: string; name: string; role: string };
  token?: string;
  error?: string;
}> {
  const cleanEmail = email?.trim().toLowerCase() || 'admin@demo.local';
  if (!plainPassword) {
    return { success: false, error: 'E-mail e senha são obrigatórios.' };
  }

  const payload: SessionPayload = {
    userId: '00000000-0000-4000-8000-000000000001',
    email: cleanEmail,
    name: 'Administrador Demo',
    role: 'admin',
    tier: 'max',
  };
  const token = await createSession(payload);
  return {
    success: true,
    user: {
      id: payload.userId,
      email: payload.email,
      name: payload.name,
      role: 'admin',
    },
    token,
  };
}

export async function authenticateMember(
  email: string,
  plainPassword: string
): Promise<{
  success: boolean;
  user?: { id: string; email: string; name: string; role: string; tier: string };
  member?: { id: string; email: string; name: string; role: string; tier: string };
  token?: string;
  error?: string;
}> {
  const cleanEmail = email?.trim().toLowerCase() || 'membro@demo.local';
  if (!plainPassword) {
    return { success: false, error: 'E-mail e senha são obrigatórios.' };
  }

  const isAdmin = cleanEmail.includes('admin');
  const payload: SessionPayload = {
    userId: isAdmin ? '00000000-0000-4000-8000-000000000001' : '00000000-0000-4000-8000-000000000002',
    email: cleanEmail,
    name: isAdmin ? 'Administrador Demo' : 'Membro VIP Demo',
    role: isAdmin ? 'admin' : 'member',
    tier: isAdmin ? 'max' : 'pro',
  };
  const token = await createSession(payload);
  const memberObj = {
    id: payload.userId,
    email: payload.email,
    name: payload.name,
    role: payload.role,
    tier: payload.tier || 'pro',
  };
  return {
    success: true,
    user: memberObj,
    member: memberObj,
    token,
  };
}

export function extractUserRoleAndTier(user: any): { role: string; tier: string } {
  return {
    role: user?.role || 'admin',
    tier: user?.tier || 'max',
  };
}
