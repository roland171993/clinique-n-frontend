// ============================================================
// Hook personnalisé — Factures du patient connecté (TanStack Query)
// ============================================================

'use client';

import { useQuery } from '@tanstack/react-query';
import { creerServiceFactures } from '@clinique-n/client-api';
import { creerClientApiPatient } from '@/lib/api';

export const CLES_CACHE_FACTURES_PATIENT = {
  tous: ['factures-patient'] as const,
  liste: (filtres: object) => [...CLES_CACHE_FACTURES_PATIENT.tous, filtres] as const,
};

/** Hook — Mes factures (patient connecté) */
export function useMesFactures(parametres: { page?: number; per_page?: number }) {
  const serviceFactures = creerServiceFactures(creerClientApiPatient());

  return useQuery({
    queryKey: CLES_CACHE_FACTURES_PATIENT.liste(parametres),
    queryFn: () => serviceFactures.obtenirMesFactures(parametres),
    staleTime: 1000 * 60 * 3,
  });
}
