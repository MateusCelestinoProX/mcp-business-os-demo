'use client';

import { useEffect } from 'react';

/**
 * SmartCacheEngine (Modo Demo Leve)
 * Desativa Speculation Rules / Prefetch agressivo e remove Service Workers antigos
 * para evitar consumo excessivo de banda na Vercel.
 */
export function SmartCacheEngine() {
  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker
        .getRegistrations()
        .then((registrations) => {
          for (const reg of registrations) {
            reg.unregister().catch(() => {});
          }
        })
        .catch(() => {});
    }
  }, []);

  return null;
}
