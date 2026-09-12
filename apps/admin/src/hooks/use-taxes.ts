// ============================================================
// Hook personnalisé — Gestion des taxes (TanStack Query)
// ============================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServiceTaxes } from '@clinique-n/client-api';
import type { CorpsTaxe } from '@clinique-n/types';
import { creerClientApiClient } from '@/lib/api';

export const CLES_CACHE_TAXES = ['taxes'] as const;

export function useListeTaxes() {
  const service = creerServiceTaxes(creerClientApiClient());
  return useQuery({
    queryKey: CLES_CACHE_TAXES,
    queryFn: () => service.listerTaxes(),
    staleTime: 1000 * 60,
  });
}

export function useCreerTaxe() {
  const clientCache = useQueryClient();
  const service = creerServiceTaxes(creerClientApiClient());
  return useMutation({
    mutationFn: (corps: CorpsTaxe) => service.creerTaxe(corps),
    onSuccess: () => void clientCache.invalidateQueries({ queryKey: CLES_CACHE_TAXES }),
  });
}

export function useMettreAJourTaxe() {
  const clientCache = useQueryClient();
  const service = creerServiceTaxes(creerClientApiClient());
  return useMutation({
    mutationFn: ({ id, corps }: { id: number; corps: CorpsTaxe }) => service.mettreAJourTaxe(id, corps),
    onSuccess: () => void clientCache.invalidateQueries({ queryKey: CLES_CACHE_TAXES }),
  });
}

export function useDefinirTaxeDefaut() {
  const clientCache = useQueryClient();
  const service = creerServiceTaxes(creerClientApiClient());
  return useMutation({
    mutationFn: (id: number) => service.definirTaxeDefaut(id),
    onSuccess: () => void clientCache.invalidateQueries({ queryKey: CLES_CACHE_TAXES }),
  });
}

export function useSupprimerTaxe() {
  const clientCache = useQueryClient();
  const service = creerServiceTaxes(creerClientApiClient());
  return useMutation({
    mutationFn: (id: number) => service.supprimerTaxe(id),
    onSuccess: () => void clientCache.invalidateQueries({ queryKey: CLES_CACHE_TAXES }),
  });
}
