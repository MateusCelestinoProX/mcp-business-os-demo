/**
 * Demo Mode Database Stub — Zero conexões reais (Vercel Serverless leve)
 */

export const isDbConfigured = false;

export const db: any = null;

export function getDb() {
  return null;
}

export async function checkDatabaseHealth() {
  return {
    ok: true,
    mode: 'demo-mock',
    latencyMs: 1,
    message: 'Modo Demo Estático/Serverless Mock ativo (sem banco externo).',
  };
}

export const checkDbStatus = checkDatabaseHealth;

export * from './schema';
