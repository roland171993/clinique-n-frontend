// ============================================================
// Hook personnalisé — Gestion des langues (TanStack Query)
// ============================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServiceLangues } from '@clinique-n/client-api';
import type { CorpsLangue } from '@clinique-n/types';
import { creerClientApiClient } from '@/lib/api';

export const CLES_CACHE_LANGUES = ['langues'] as const;

export function useListeLangues() {
  const service = creerServiceLangues(creerClientApiClient());
  return useQuery({
    queryKey: CLES_CACHE_LANGUES,
    queryFn: () => service.listerLangues(),
    staleTime: 1000 * 60,
  });
}

export function useCreerLangue() {
  const clientCache = useQueryClient();
  const service = creerServiceLangues(creerClientApiClient());
  return useMutation({
    mutationFn: (corps: CorpsLangue) => service.creerLangue(corps),
    onSuccess: () => void clientCache.invalidateQueries({ queryKey: CLES_CACHE_LANGUES }),
  });
}

export function useMettreAJourLangue() {
  const clientCache = useQueryClient();
  const service = creerServiceLangues(creerClientApiClient());
  return useMutation({
    mutationFn: ({ id, corps }: { id: number; corps: CorpsLangue }) => service.mettreAJourLangue(id, corps),
    onSuccess: () => void clientCache.invalidateQueries({ queryKey: CLES_CACHE_LANGUES }),
  });
}

export function useDefinirLangueDefaut() {
  const clientCache = useQueryClient();
  const service = creerServiceLangues(creerClientApiClient());
  return useMutation({
    mutationFn: (id: number) => service.definirLangueDefaut(id),
    onSuccess: () => void clientCache.invalidateQueries({ queryKey: CLES_CACHE_LANGUES }),
  });
}
