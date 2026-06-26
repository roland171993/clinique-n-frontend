// ============================================================
// Hook personnalisé — Gestion des patients (TanStack Query)
// ============================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServicePatients } from '@clinique-n/client-api';
import { creerClientApiClient } from '@/lib/api';
import type { ParametresPagination } from '@clinique-n/types';

/** Clés de cache pour les patients */
export const CLES_CACHE_PATIENTS = {
  tous: ['patients'] as const,
  listes: () => [...CLES_CACHE_PATIENTS.tous, 'liste'] as const,
  liste: (filtres: object) => [...CLES_CACHE_PATIENTS.listes(), filtres] as const,
  detail: (id: number) => [...CLES_CACHE_PATIENTS.tous, 'detail', id] as const,
};

/** Hook pour lister les patients */
export function useListePatients(parametres: ParametresPagination & { statut?: string }) {
  const servicePatients = creerServicePatients(creerClientApiClient());

  return useQuery({
    queryKey: CLES_CACHE_PATIENTS.liste(parametres),
    queryFn: () => servicePatients.listerPatients(parametres),
    staleTime: 1000 * 60 * 5, // Cache 5 minutes
  });
}

/** Hook pour suspendre/activer un compte patient */
export function useChangerStatutPatient() {
  const clientCache = useQueryClient();
  const servicePatients = creerServicePatients(creerClientApiClient());

  return useMutation({
    mutationFn: ({ id, statut }: { id: number; statut: 'actif' | 'suspendu' }) =>
      servicePatients.changerStatutPatient(id, statut),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_PATIENTS.tous });
    },
  });
}
