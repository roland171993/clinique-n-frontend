// ============================================================
// Hook personnalisé — Panier du patient connecté (TanStack Query)
// ============================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServiceProduits } from '@clinique-n/client-api';
import { creerClientApiPatient } from '@/lib/api';

export const CLES_CACHE_PANIER = {
  tous: ['panier'] as const,
};

/** Hook — Mon panier */
export function useMonPanier() {
  const serviceProduits = creerServiceProduits(creerClientApiPatient());

  return useQuery({
    queryKey: CLES_CACHE_PANIER.tous,
    queryFn: () => serviceProduits.obtenirPanier(),
    staleTime: 1000 * 30,
  });
}

/** Hook — Ajouter un produit au panier */
export function useAjouterAuPanier() {
  const clientCache = useQueryClient();
  const serviceProduits = creerServiceProduits(creerClientApiPatient());

  return useMutation({
    mutationFn: ({ idProduit, quantite }: { idProduit: number; quantite: number }) =>
      serviceProduits.ajouterAuPanier(idProduit, quantite),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_PANIER.tous });
    },
  });
}

/** Hook — Modifier la quantité d'un article du panier */
export function useMettreAJourArticlePanier() {
  const clientCache = useQueryClient();
  const serviceProduits = creerServiceProduits(creerClientApiPatient());

  return useMutation({
    mutationFn: ({ idProduit, quantite }: { idProduit: number; quantite: number }) =>
      serviceProduits.mettreAJourArticlePanier(idProduit, quantite),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_PANIER.tous });
    },
  });
}

/** Hook — Retirer un article du panier */
export function useSupprimerArticlePanier() {
  const clientCache = useQueryClient();
  const serviceProduits = creerServiceProduits(creerClientApiPatient());

  return useMutation({
    mutationFn: (idProduit: number) => serviceProduits.supprimerArticlePanier(idProduit),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_PANIER.tous });
    },
  });
}
