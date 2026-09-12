// ============================================================
// Hook personnalisé — Gestion de la FAQ (TanStack Query)
// ============================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServiceFaq } from '@clinique-n/client-api';
import type { CorpsFaq } from '@clinique-n/client-api';
import { creerClientApiClient } from '@/lib/api';

export const CLES_CACHE_FAQ = {
  tous: ['faqs'] as const,
  listes: () => [...CLES_CACHE_FAQ.tous, 'liste'] as const,
  liste: (filtres: object) => [...CLES_CACHE_FAQ.listes(), filtres] as const,
};

/** Hook pour lister toutes les FAQs (actives + inactives) — admin */
export function useListeFaqs(parametres: { page: number; per_page: number }) {
  const service = creerServiceFaq(creerClientApiClient());

  return useQuery({
    queryKey: CLES_CACHE_FAQ.liste(parametres),
    queryFn: () => service.listerToutesFaqs(parametres),
    staleTime: 1000 * 60,
  });
}

/** Hook pour créer une FAQ */
export function useCreerFaq() {
  const clientCache = useQueryClient();
  const service = creerServiceFaq(creerClientApiClient());

  return useMutation({
    mutationFn: (corps: CorpsFaq) => service.creerFaq(corps),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_FAQ.tous });
    },
  });
}

/** Hook pour mettre à jour une FAQ */
export function useMettreAJourFaq() {
  const clientCache = useQueryClient();
  const service = creerServiceFaq(creerClientApiClient());

  return useMutation({
    mutationFn: ({ id, corps }: { id: number; corps: CorpsFaq }) =>
      service.mettreAJourFaq(id, corps),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_FAQ.tous });
    },
  });
}

/** Hook pour supprimer une FAQ */
export function useSupprimerFaq() {
  const clientCache = useQueryClient();
  const service = creerServiceFaq(creerClientApiClient());

  return useMutation({
    mutationFn: (id: number) => service.supprimerFaq(id),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_FAQ.tous });
    },
  });
}
