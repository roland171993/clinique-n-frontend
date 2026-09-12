// ============================================================
// Hook personnalisé — Paramètres système génériques (TanStack Query)
// ============================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServiceParametres } from '@clinique-n/client-api';
import { creerClientApiClient } from '@/lib/api';

export const CLES_CACHE_PARAMETRES = ['parametres-generaux'] as const;

export function useListeParametres() {
  const service = creerServiceParametres(creerClientApiClient());
  return useQuery({
    queryKey: CLES_CACHE_PARAMETRES,
    queryFn: () => service.listerParametres(),
    staleTime: 1000 * 60,
  });
}

export function useMettreAJourParametre() {
  const clientCache = useQueryClient();
  const service = creerServiceParametres(creerClientApiClient());
  return useMutation({
    mutationFn: ({ cle, valeur }: { cle: string; valeur: string | null }) =>
      service.mettreAJourParametre(cle, valeur),
    onSuccess: () => void clientCache.invalidateQueries({ queryKey: CLES_CACHE_PARAMETRES }),
  });
}
