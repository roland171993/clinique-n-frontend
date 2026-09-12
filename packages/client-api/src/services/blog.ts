import type { ClientApi } from '../client';
import type { ReponsePagee } from '@clinique-n/types';

/** Catégorie de blog — reflète BlogCategorySchema du backend Python. */
export interface CategorieBlog {
  id: number;
  nom: string;
  identifiant_url: string;
  description: string | null;
  created_at: string;
  updated_at: string;
}

/** Article de blog (liste, sans contenu complet) — reflète BlogPostSchema. */
export interface ArticleBlog {
  id: number;
  titre: string;
  identifiant_url: string;
  extrait: string | null;
  author_name: string | null;
  category_name: string | null;
  miniature: string | null;
  publie_le: string | null;
  vues: number;
  created_at: string;
  updated_at: string;
}

/** Article de blog (détail complet) — reflète BlogPostDetailSchema. */
export interface ArticleBlogDetail extends ArticleBlog {
  contenu: string;
}

interface ParametresListeArticles {
  page?: number;
  per_page?: number;
  category?: string;
  search?: string;
}

export function creerServiceBlog(client: ClientApi) {
  return {
    listerCategories: () => client.obtenir<CategorieBlog[]>('/blog/categories'),
    listerArticles: (p: ParametresListeArticles) =>
      client.obtenir<ReponsePagee<ArticleBlog>>('/blog/posts', p),
    obtenirArticle: (identifiantUrl: string) =>
      client.obtenir<ArticleBlogDetail>(`/blog/posts/${identifiantUrl}`),
  };
}
