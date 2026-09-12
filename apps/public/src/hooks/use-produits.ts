// ============================================================
// Hook personnalisé — Catalogue de produits (TanStack Query)
// ============================================================

'use client';

import { useQuery } from '@tanstack/react-query';
import { creerServiceProduits } from '@clinique-n/client-api';
import type { ParametresListeProduits } from '@clinique-n/client-api';
import { clientApiPublic } from '@/lib/api';

export const CLES_CACHE_PRODUITS = {
  listes: () => ['produits', 'liste'] as const,
  liste: (filtres: object) => [...CLES_CACHE_PRODUITS.listes(), filtres] as const,
};

/** Hook — Lister les produits du catalogue public */
export function useListeProduits(parametres: ParametresListeProduits) {
  const serviceProduits = creerServiceProduits(clientApiPublic);

  return useQuery({
    queryKey: CLES_CACHE_PRODUITS.liste(parametres),
    queryFn: () => serviceProduits.listerProduits(parametres),
    staleTime: 1000 * 60 * 2,
  });
}

/** Hook — Détail d'un produit par son slug */
export function useProduit(identifiantUrl: string) {
  const serviceProduits = creerServiceProduits(clientApiPublic);

  return useQuery({
    queryKey: ['produits', 'detail', identifiantUrl],
    queryFn: () => serviceProduits.obtenirProduitParSlug(identifiantUrl),
    staleTime: 1000 * 60 * 2,
    enabled: !!identifiantUrl,
  });
}
