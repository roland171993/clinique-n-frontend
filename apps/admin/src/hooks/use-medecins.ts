// ============================================================
// Hook personnalisé — Gestion des médecins (TanStack Query)
// ============================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServiceMedecins } from '@clinique-n/client-api';
import type { ParametresListeMedecins, CorpsCreationMedecin } from '@clinique-n/client-api';
import type { MiseAJourProfilMedecin } from '@clinique-n/types';
import { creerClientApiClient } from '@/lib/api';

export const CLES_CACHE_MEDECINS = {
  tous: ['medecins'] as const,
  listes: () => [...CLES_CACHE_MEDECINS.tous, 'liste'] as const,
  liste: (filtres: object) => [...CLES_CACHE_MEDECINS.listes(), filtres] as const,
};

/** Hook pour lister les médecins */
export function useListeMedecins(parametres: ParametresListeMedecins) {
  const serviceMedecins = creerServiceMedecins(creerClientApiClient());

  return useQuery({
    queryKey: CLES_CACHE_MEDECINS.liste(parametres),
    queryFn: () => serviceMedecins.listerMedecins(parametres),
    staleTime: 1000 * 60 * 2,
  });
}

/** Hook pour créer un médecin au sein d'une clinique */
export function useCreerMedecin() {
  const clientCache = useQueryClient();
  const serviceMedecins = creerServiceMedecins(creerClientApiClient());

  return useMutation({
    mutationFn: ({ idClinique, corps }: { idClinique: number; corps: CorpsCreationMedecin }) =>
      serviceMedecins.creerMedecin(idClinique, corps),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_MEDECINS.tous });
    },
  });
}

/** Hook pour mettre à jour un médecin */
export function useMettreAJourMedecin() {
  const clientCache = useQueryClient();
  const serviceMedecins = creerServiceMedecins(creerClientApiClient());

  return useMutation({
    mutationFn: ({ id, corps }: { id: number; corps: MiseAJourProfilMedecin }) =>
      serviceMedecins.mettreAJourMedecin(id, corps),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_MEDECINS.tous });
    },
  });
}

/** Hook pour activer/désactiver la disponibilité d'un médecin */
export function useBasculerDisponibiliteMedecin() {
  const clientCache = useQueryClient();
  const serviceMedecins = creerServiceMedecins(creerClientApiClient());

  return useMutation({
    mutationFn: ({ id, estDisponible }: { id: number; estDisponible: boolean }) =>
      serviceMedecins.basculerDisponibiliteMedecin(id, estDisponible),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_MEDECINS.tous });
    },
  });
}

/** Hook pour supprimer un médecin */
export function useSupprimerMedecin() {
  const clientCache = useQueryClient();
  const serviceMedecins = creerServiceMedecins(creerClientApiClient());

  return useMutation({
    mutationFn: (id: number) => serviceMedecins.supprimerMedecin(id),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_MEDECINS.tous });
    },
  });
}
