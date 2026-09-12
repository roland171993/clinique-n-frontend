// ============================================================
// Hook personnalisé — Gestion des produits (TanStack Query)
// ============================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServiceProduits } from '@clinique-n/client-api';
import type {
  ParametresListeProduits,
  CorpsCreationProduit,
  CorpsMiseAJourProduit,
  CorpsCreationCategorieProduit,
} from '@clinique-n/client-api';
import { creerClientApiClient } from '@/lib/api';

export const CLES_CACHE_PRODUITS = {
  tous: ['produits'] as const,
  listes: () => [...CLES_CACHE_PRODUITS.tous, 'liste'] as const,
  liste: (filtres: object) => [...CLES_CACHE_PRODUITS.listes(), filtres] as const,
};

export const CLES_CACHE_CATEGORIES_PRODUITS = {
  tous: ['categories-produits'] as const,
};

/** Hook pour lister les produits */
export function useListeProduits(parametres: ParametresListeProduits) {
  const serviceProduits = creerServiceProduits(creerClientApiClient());

  return useQuery({
    queryKey: CLES_CACHE_PRODUITS.liste(parametres),
    queryFn: () => serviceProduits.listerProduitsAdmin(parametres),
    staleTime: 1000 * 60 * 2,
  });
}

/** Hook pour lister les catégories de produits (arbre) */
export function useListeCategoriesProduits() {
  const serviceProduits = creerServiceProduits(creerClientApiClient());

  return useQuery({
    queryKey: CLES_CACHE_CATEGORIES_PRODUITS.tous,
    queryFn: () => serviceProduits.listerCategoriesProduits(),
    staleTime: 1000 * 60 * 5,
  });
}

/** Hook pour créer un produit */
export function useCreerProduit() {
  const clientCache = useQueryClient();
  const serviceProduits = creerServiceProduits(creerClientApiClient());

  return useMutation({
    mutationFn: (corps: CorpsCreationProduit) => serviceProduits.creerProduitAdmin(corps),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_PRODUITS.tous });
    },
  });
}

/** Hook pour mettre à jour un produit */
export function useMettreAJourProduit() {
  const clientCache = useQueryClient();
  const serviceProduits = creerServiceProduits(creerClientApiClient());

  return useMutation({
    mutationFn: ({ id, corps }: { id: number; corps: CorpsMiseAJourProduit }) =>
      serviceProduits.mettreAJourProduitAdmin(id, corps),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_PRODUITS.tous });
    },
  });
}

/** Hook pour activer/désactiver un produit */
export function useBasculerActiviteProduit() {
  const clientCache = useQueryClient();
  const serviceProduits = creerServiceProduits(creerClientApiClient());

  return useMutation({
    mutationFn: (id: number) => serviceProduits.basculerActiviteProduitAdmin(id),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_PRODUITS.tous });
    },
  });
}

/** Hook pour supprimer un produit */
export function useSupprimerProduit() {
  const clientCache = useQueryClient();
  const serviceProduits = creerServiceProduits(creerClientApiClient());

  return useMutation({
    mutationFn: (id: number) => serviceProduits.supprimerProduitAdmin(id),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_PRODUITS.tous });
    },
  });
}

/** Hook pour créer une catégorie de produit (utilisé depuis le formulaire produit) */
export function useCreerCategorieProduit() {
  const clientCache = useQueryClient();
  const serviceProduits = creerServiceProduits(creerClientApiClient());

  return useMutation({
    mutationFn: (corps: CorpsCreationCategorieProduit) =>
      serviceProduits.creerCategorieProduitAdmin(corps),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_CATEGORIES_PRODUITS.tous });
    },
  });
}
