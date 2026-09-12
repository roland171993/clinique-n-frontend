// ============================================================
// Hook personnalisé — Blog public (TanStack Query)
// ============================================================

'use client';

import { useQuery } from '@tanstack/react-query';
import { creerServiceBlog } from '@clinique-n/client-api';
import { clientApiPublic } from '@/lib/api';

const serviceBlog = creerServiceBlog(clientApiPublic);

/** Hook — Liste des articles de blog publiés */
export function useArticlesBlog(parametres: { page?: number; per_page?: number; category?: string; search?: string }) {
  return useQuery({
    queryKey: ['blog-articles', parametres],
    queryFn: () => serviceBlog.listerArticles(parametres),
    staleTime: 1000 * 60 * 10,
  });
}

/** Hook — Catégories de blog */
export function useCategoriesBlog() {
  return useQuery({
    queryKey: ['blog-categories'],
    queryFn: () => serviceBlog.listerCategories(),
    staleTime: 1000 * 60 * 30,
  });
}

/** Hook — Détail d'un article de blog */
export function useArticleBlog(identifiantUrl: string) {
  return useQuery({
    queryKey: ['blog-article', identifiantUrl],
    queryFn: () => serviceBlog.obtenirArticle(identifiantUrl),
    staleTime: 1000 * 60 * 10,
    enabled: !!identifiantUrl,
  });
}
