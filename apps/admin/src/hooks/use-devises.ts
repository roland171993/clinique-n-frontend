// ============================================================
// Hook personnalisé — Gestion des devises (TanStack Query)
// ============================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServiceDevises } from '@clinique-n/client-api';
import type { CorpsDevise } from '@clinique-n/types';
import { creerClientApiClient } from '@/lib/api';

export const CLES_CACHE_DEVISES = ['devises'] as const;

export function useListeDevises() {
  const service = creerServiceDevises(creerClientApiClient());
  return useQuery({
    queryKey: CLES_CACHE_DEVISES,
    queryFn: () => service.listerDevises(),
    staleTime: 1000 * 60,
  });
}

export function useCreerDevise() {
  const clientCache = useQueryClient();
  const service = creerServiceDevises(creerClientApiClient());
  return useMutation({
    mutationFn: (corps: CorpsDevise) => service.creerDevise(corps),
    onSuccess: () => void clientCache.invalidateQueries({ queryKey: CLES_CACHE_DEVISES }),
  });
}

export function useMettreAJourDevise() {
  const clientCache = useQueryClient();
  const service = creerServiceDevises(creerClientApiClient());
  return useMutation({
    mutationFn: ({ id, corps }: { id: number; corps: CorpsDevise }) => service.mettreAJourDevise(id, corps),
    onSuccess: () => void clientCache.invalidateQueries({ queryKey: CLES_CACHE_DEVISES }),
  });
}

export function useDefinirDeviseDefaut() {
  const clientCache = useQueryClient();
  const service = creerServiceDevises(creerClientApiClient());
  return useMutation({
    mutationFn: (id: number) => service.definirDeviseDefaut(id),
    onSuccess: () => void clientCache.invalidateQueries({ queryKey: CLES_CACHE_DEVISES }),
  });
}
