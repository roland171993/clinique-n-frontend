// ============================================================
// Hook personnalisé — Gestion des cliniques (TanStack Query)
// ============================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServiceCliniques } from '@clinique-n/client-api';
import type {
  ParametresListeCliniques,
  CorpsCreationClinique,
  CorpsMiseAJourClinique,
} from '@clinique-n/client-api';
import { creerClientApiClient } from '@/lib/api';

export const CLES_CACHE_CLINIQUES = {
  tous: ['cliniques'] as const,
  listes: () => [...CLES_CACHE_CLINIQUES.tous, 'liste'] as const,
  liste: (filtres: object) => [...CLES_CACHE_CLINIQUES.listes(), filtres] as const,
};

/** Hook pour lister les cliniques */
export function useListeCliniques(parametres: ParametresListeCliniques) {
  const serviceCliniques = creerServiceCliniques(creerClientApiClient());

  return useQuery({
    queryKey: CLES_CACHE_CLINIQUES.liste(parametres),
    queryFn: () => serviceCliniques.listerCliniquesAdmin(parametres),
    staleTime: 1000 * 60 * 2,
  });
}

/** Hook pour créer une clinique */
export function useCreerClinique() {
  const clientCache = useQueryClient();
  const serviceCliniques = creerServiceCliniques(creerClientApiClient());

  return useMutation({
    mutationFn: (corps: CorpsCreationClinique) => serviceCliniques.creerClinique(corps),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_CLINIQUES.tous });
    },
  });
}

/** Hook pour mettre à jour une clinique */
export function useMettreAJourClinique() {
  const clientCache = useQueryClient();
  const serviceCliniques = creerServiceCliniques(creerClientApiClient());

  return useMutation({
    mutationFn: ({ id, corps }: { id: number; corps: CorpsMiseAJourClinique }) =>
      serviceCliniques.mettreAJourClinique(id, corps),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_CLINIQUES.tous });
    },
  });
}

/** Hook pour activer/désactiver une clinique */
export function useBasculerActiviteClinique() {
  const clientCache = useQueryClient();
  const serviceCliniques = creerServiceCliniques(creerClientApiClient());

  return useMutation({
    mutationFn: (id: number) => serviceCliniques.basculerActiviteClinique(id),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_CLINIQUES.tous });
    },
  });
}

/** Hook pour supprimer une clinique */
export function useSupprimerClinique() {
  const clientCache = useQueryClient();
  const serviceCliniques = creerServiceCliniques(creerClientApiClient());

  return useMutation({
    mutationFn: (id: number) => serviceCliniques.supprimerClinique(id),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_CLINIQUES.tous });
    },
  });
}
