// ============================================================
// Hook personnalisé — Gestion de la facturation (TanStack Query)
// ============================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServiceFactures } from '@clinique-n/client-api';
import { creerClientApiClient } from '@/lib/api';

export const CLES_CACHE_FACTURATION = {
  tous: ['facturation'] as const,
  listes: () => [...CLES_CACHE_FACTURATION.tous, 'liste'] as const,
  liste: (filtres: object) => [...CLES_CACHE_FACTURATION.listes(), filtres] as const,
  statistiques: () => [...CLES_CACHE_FACTURATION.tous, 'statistiques'] as const,
};

/** Hook pour lister les factures (vue admin, toutes cliniques) */
export function useListeFactures(parametres: { page: number; per_page: number; statut?: string | undefined }) {
  const serviceFactures = creerServiceFactures(creerClientApiClient());

  return useQuery({
    queryKey: CLES_CACHE_FACTURATION.liste(parametres),
    queryFn: () => serviceFactures.listerFactures(parametres),
    staleTime: 1000 * 60,
  });
}

/** Hook pour les statistiques globales de facturation */
export function useStatistiquesFacturation() {
  const serviceFactures = creerServiceFactures(creerClientApiClient());

  return useQuery({
    queryKey: CLES_CACHE_FACTURATION.statistiques(),
    queryFn: () => serviceFactures.obtenirStatistiquesFacturation(),
    staleTime: 1000 * 60,
  });
}

/** Hook pour changer le statut d'une facture (marquer payée, émise, annulée) */
export function useChangerStatutFacture() {
  const clientCache = useQueryClient();
  const serviceFactures = creerServiceFactures(creerClientApiClient());

  return useMutation({
    mutationFn: ({ id, statut }: { id: number; statut: 'issued' | 'paid' | 'cancelled' }) =>
      serviceFactures.changerStatutFacture(id, statut),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_FACTURATION.tous });
    },
  });
}
