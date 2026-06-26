// ============================================================
// Hook personnalisé — Gestion des rendez-vous (TanStack Query)
// ============================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServiceRendezVous } from '@clinique-n/client-api';
import { creerClientApiClient } from '@/lib/api';
import type { ParametresPagination } from '@clinique-n/types';

export const CLES_CACHE_RENDEZ_VOUS = {
  tous: ['rendez-vous'] as const,
  listes: () => [...CLES_CACHE_RENDEZ_VOUS.tous, 'liste'] as const,
  liste: (filtres: object) => [...CLES_CACHE_RENDEZ_VOUS.listes(), filtres] as const,
  detail: (id: number) => [...CLES_CACHE_RENDEZ_VOUS.tous, 'detail', id] as const,
};

/** Hook pour lister les rendez-vous avec filtres */
export function useListeRendezVous(
  parametres: ParametresPagination & { statut?: string; medecin_id?: number; date_debut?: string },
) {
  const serviceRendezVous = creerServiceRendezVous(creerClientApiClient());

  return useQuery({
    queryKey: CLES_CACHE_RENDEZ_VOUS.liste(parametres),
    queryFn: () => serviceRendezVous.listerRendezVous(parametres),
    staleTime: 1000 * 60 * 2,
  });
}

/** Hook pour obtenir un rendez-vous par ID */
export function useRendezVous(identifiant: number) {
  const serviceRendezVous = creerServiceRendezVous(creerClientApiClient());

  return useQuery({
    queryKey: CLES_CACHE_RENDEZ_VOUS.detail(identifiant),
    queryFn: () => serviceRendezVous.obtenirRendezVous(identifiant),
    enabled: identifiant > 0,
  });
}

/** Hook pour annuler un rendez-vous */
export function useAnnulerRendezVous() {
  const clientCache = useQueryClient();
  const serviceRendezVous = creerServiceRendezVous(creerClientApiClient());

  return useMutation({
    mutationFn: ({ id, motif }: { id: number; motif?: string }) =>
      serviceRendezVous.annulerRendezVous(id, motif),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_RENDEZ_VOUS.tous });
    },
  });
}
