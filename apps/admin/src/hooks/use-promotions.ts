// ============================================================
// Hook personnalisé — Gestion des promotions (TanStack Query)
// ============================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServicePromotions } from '@clinique-n/client-api';
import type { CorpsPromotion } from '@clinique-n/client-api';
import { creerClientApiClient } from '@/lib/api';

export const CLES_CACHE_PROMOTIONS = {
  tous: ['promotions'] as const,
  listes: () => [...CLES_CACHE_PROMOTIONS.tous, 'liste'] as const,
  liste: (filtres: object) => [...CLES_CACHE_PROMOTIONS.listes(), filtres] as const,
};

/** Hook pour lister les promotions */
export function useListePromotions(parametres: { page: number; per_page: number }) {
  const service = creerServicePromotions(creerClientApiClient());

  return useQuery({
    queryKey: CLES_CACHE_PROMOTIONS.liste(parametres),
    queryFn: () => service.listerPromotions(parametres),
    staleTime: 1000 * 60,
  });
}

/** Hook pour créer une promotion */
export function useCreerPromotion() {
  const clientCache = useQueryClient();
  const service = creerServicePromotions(creerClientApiClient());

  return useMutation({
    mutationFn: (corps: CorpsPromotion) => service.creerPromotion(corps),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_PROMOTIONS.tous });
    },
  });
}

/** Hook pour mettre à jour une promotion */
export function useMettreAJourPromotion() {
  const clientCache = useQueryClient();
  const service = creerServicePromotions(creerClientApiClient());

  return useMutation({
    mutationFn: ({ id, corps }: { id: number; corps: CorpsPromotion }) =>
      service.mettreAJourPromotion(id, corps),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_PROMOTIONS.tous });
    },
  });
}

/** Hook pour supprimer une promotion */
export function useSupprimerPromotion() {
  const clientCache = useQueryClient();
  const service = creerServicePromotions(creerClientApiClient());

  return useMutation({
    mutationFn: (id: number) => service.supprimerPromotion(id),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_PROMOTIONS.tous });
    },
  });
}
