// ============================================================
// Hook — Patients du médecin connecté (dérivés de ses rendez-vous)
// ============================================================

'use client';

import { useQuery } from '@tanstack/react-query';
import { creerServiceMedecins } from '@clinique-n/client-api';
import { creerClientApiClient } from '@/lib/api';
import type { ParametresPagination } from '@clinique-n/types';

export const CLES_CACHE_PATIENTS = {
  tous: ['medecin', 'patients'] as const,
  liste: (p: ParametresPagination) => [...CLES_CACHE_PATIENTS.tous, p] as const,
};

/** Hook — Lister les patients du médecin connecté */
export function useMesPatients(pagination: ParametresPagination) {
  const service = creerServiceMedecins(creerClientApiClient());
  return useQuery({
    queryKey: CLES_CACHE_PATIENTS.liste(pagination),
    queryFn: () => service.obtenirMesPatients(pagination),
    staleTime: 1000 * 60 * 5,
  });
}
