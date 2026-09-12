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
  est_publie: boolean;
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

/** Corps pour créer/modifier un article (POST/PUT /admin/blog/posts). */
export interface CorpsArticleBlog {
  titre?: string;
  identifiant_url?: string;
  extrait?: string | null;
  contenu?: string;
  id_categorie?: number | null;
  miniature?: string | null;
  est_publie?: boolean;
}

export function creerServiceBlog(client: ClientApi) {
  return {
    listerCategories: () => client.obtenir<CategorieBlog[]>('/blog/categories'),
    listerArticles: (p: ParametresListeArticles) =>
      client.obtenir<ReponsePagee<ArticleBlog>>(
        '/blog/posts',
        p as Record<string, string | number | boolean | undefined | null>,
      ),
    obtenirArticle: (identifiantUrl: string) =>
      client.obtenir<ArticleBlogDetail>(`/blog/posts/${identifiantUrl}`),

    // ── Admin ──────────────────────────────────────────────────────────────
    listerTousArticles: (p: { page?: number; per_page?: number }) =>
      client.obtenir<ReponsePagee<ArticleBlog>>(
        '/admin/blog/posts',
        p as Record<string, string | number | boolean | undefined | null>,
      ),
    creerArticle: (corps: CorpsArticleBlog) =>
      client.creer<ArticleBlogDetail>('/admin/blog/posts', corps),
    mettreAJourArticle: (id: number, corps: CorpsArticleBlog) =>
      client.remplacer<ArticleBlogDetail>(`/admin/blog/posts/${id}`, corps),
    supprimerArticle: (id: number) => client.supprimer<void>(`/admin/blog/posts/${id}`),
  };
}
