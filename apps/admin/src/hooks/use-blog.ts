// ============================================================
// Hook personnalisé — Gestion du blog (TanStack Query)
// ============================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServiceBlog } from '@clinique-n/client-api';
import type { CorpsArticleBlog } from '@clinique-n/client-api';
import { creerClientApiClient } from '@/lib/api';

export const CLES_CACHE_BLOG = {
  tous: ['blog-articles'] as const,
  listes: () => [...CLES_CACHE_BLOG.tous, 'liste'] as const,
  liste: (filtres: object) => [...CLES_CACHE_BLOG.listes(), filtres] as const,
  categories: ['blog-categories'] as const,
};

/** Hook pour lister tous les articles (publiés + brouillons) — admin */
export function useListeArticles(parametres: { page: number; per_page: number }) {
  const service = creerServiceBlog(creerClientApiClient());

  return useQuery({
    queryKey: CLES_CACHE_BLOG.liste(parametres),
    queryFn: () => service.listerTousArticles(parametres),
    staleTime: 1000 * 60,
  });
}

/** Hook pour lister les catégories de blog */
export function useCategoriesBlog() {
  const service = creerServiceBlog(creerClientApiClient());

  return useQuery({
    queryKey: CLES_CACHE_BLOG.categories,
    queryFn: () => service.listerCategories(),
    staleTime: 1000 * 60 * 5,
  });
}

/** Hook pour créer un article de blog */
export function useCreerArticle() {
  const clientCache = useQueryClient();
  const service = creerServiceBlog(creerClientApiClient());

  return useMutation({
    mutationFn: (corps: CorpsArticleBlog) => service.creerArticle(corps),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_BLOG.tous });
    },
  });
}

/** Hook pour mettre à jour un article de blog */
export function useMettreAJourArticle() {
  const clientCache = useQueryClient();
  const service = creerServiceBlog(creerClientApiClient());

  return useMutation({
    mutationFn: ({ id, corps }: { id: number; corps: CorpsArticleBlog }) =>
      service.mettreAJourArticle(id, corps),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_BLOG.tous });
    },
  });
}

/** Hook pour supprimer un article de blog */
export function useSupprimerArticle() {
  const clientCache = useQueryClient();
  const service = creerServiceBlog(creerClientApiClient());

  return useMutation({
    mutationFn: (id: number) => service.supprimerArticle(id),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_BLOG.tous });
    },
  });
}
