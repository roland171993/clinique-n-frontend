import type { ClientApi } from '../client';
import type { ReponsePagee } from '@clinique-n/types';

/** Reflète ProductImageSchema du backend (app/modules/produit/api/schemas.py). */
export interface ImageProduit {
  id: number;
  id_produit: number;
  image: string;
  est_principal: boolean;
  ordre_affichage: number;
}

/** Reflète ProductListSchema du backend — schéma allégé pour la liste. */
export interface ProduitListe {
  id: number;
  nom: string;
  identifiant_url: string;
  short_description?: string | null;
  prix: string;
  prix_remise?: string | null;
  quantite_stock: number;
  est_actif: boolean;
  est_mis_en_avant: boolean;
  category_name?: string | null;
  brand_name?: string | null;
  images: ImageProduit[];
  created_at: string;
  updated_at: string;
}

/** Reflète ProductDetailSchema du backend — schéma complet. */
export interface ProduitDetail {
  id: number;
  id_prestataire: number;
  id_categorie: number;
  id_marque?: number | null;
  id_unite?: number | null;
  nom: string;
  identifiant_url: string;
  description?: string | null;
  short_description?: string | null;
  prix: string;
  prix_remise?: string | null;
  quantite_stock: number;
  reference_article?: string | null;
  est_actif: boolean;
  est_mis_en_avant: boolean;
  poids?: string | null;
  id_taxe?: number | null;
  category_name?: string | null;
  brand_name?: string | null;
  unit_name?: string | null;
  images: ImageProduit[];
  created_at: string;
  updated_at: string;
}

/** Reflète ProductCategorySchema du backend (arbre de catégories). */
export interface CategorieProduit {
  id: number;
  nom: string;
  identifiant_url: string;
  id_parent?: number | null;
  image?: string | null;
  description?: string | null;
  est_actif: boolean;
  ordre_affichage: number;
  children: CategorieProduit[];
  created_at: string;
  updated_at: string;
}

/** Reflète CartItemSchema du backend. */
export interface ArticlePanier {
  id: number;
  id_panier: number;
  id_produit: number;
  quantite: number;
  prix_unitaire: string;
  sous_total: string;
  nom_produit?: string | null;
  product_image?: string | null;
  created_at: string;
  updated_at: string;
}

/** Reflète CartSchema du backend. */
export interface Panier {
  id: number;
  id_utilisateur: number;
  items: ArticlePanier[];
  total: string;
  item_count: number;
  created_at: string;
  updated_at: string;
}

export interface ParametresListeProduits {
  page?: number | undefined;
  per_page?: number | undefined;
  id_categorie?: number | undefined;
  id_marque?: number | undefined;
  search?: string | undefined;
  min_price?: number | undefined;
  max_price?: number | undefined;
  est_mis_en_avant?: boolean | undefined;
}

/** Corps pour la création d'un produit (POST /admin/produits). */
export interface CorpsCreationProduit {
  id_prestataire: number;
  id_categorie: number;
  id_marque?: number | undefined;
  id_unite?: number | undefined;
  nom: string;
  identifiant_url: string;
  description?: string | undefined;
  short_description?: string | undefined;
  prix: number;
  prix_remise?: number | undefined;
  quantite_stock?: number | undefined;
  reference_article?: string | undefined;
  est_actif?: boolean | undefined;
  est_mis_en_avant?: boolean | undefined;
  poids?: number | undefined;
  id_taxe?: number | undefined;
}

/** Corps pour la mise à jour d'un produit (PUT /admin/produits/{id}). */
export type CorpsMiseAJourProduit = Partial<Omit<CorpsCreationProduit, 'id_prestataire'>>;

/** Corps pour la création d'une catégorie (POST /admin/categories-produits). */
export interface CorpsCreationCategorieProduit {
  nom: string;
  identifiant_url: string;
  id_parent?: number | undefined;
  image?: string | undefined;
  description?: string | undefined;
  est_actif?: boolean | undefined;
  ordre_affichage?: number | undefined;
}

export function creerServiceProduits(client: ClientApi) {
  return {
    // ── Public ─────────────────────────────────────────────────────────────
    listerProduits: (p: ParametresListeProduits) =>
      client.obtenir<ReponsePagee<ProduitListe>>(
        '/produits',
        p as Record<string, string | number | boolean | undefined | null>,
      ),
    obtenirProduitParSlug: (identifiantUrl: string) =>
      client.obtenir<ProduitDetail>(`/produits/${identifiantUrl}`),
    listerCategoriesProduits: () =>
      client.obtenir<CategorieProduit[]>('/categories-produits'),

    // ── Admin ──────────────────────────────────────────────────────────────
    // GET /admin/produits (distinct de GET /produits public) : inclut les
    // produits désactivés, sinon ils deviennent invisibles/impossibles à
    // réactiver une fois basculés inactifs depuis l'admin.
    listerProduitsAdmin: (p: ParametresListeProduits) =>
      client.obtenir<ReponsePagee<ProduitListe>>(
        '/admin/produits',
        p as Record<string, string | number | boolean | undefined | null>,
      ),
    creerProduitAdmin: (corps: CorpsCreationProduit) =>
      client.creer<ProduitDetail>('/admin/produits', corps),
    mettreAJourProduitAdmin: (id: number, corps: CorpsMiseAJourProduit) =>
      client.remplacer<ProduitDetail>(`/admin/produits/${id}`, corps),
    supprimerProduitAdmin: (id: number) =>
      client.supprimer<void>(`/admin/produits/${id}`),
    basculerActiviteProduitAdmin: (id: number) =>
      client.modifier<ProduitDetail>(`/admin/produits/${id}/basculer`, {}),
    creerCategorieProduitAdmin: (corps: CorpsCreationCategorieProduit) =>
      client.creer<CategorieProduit>('/admin/categories-produits', corps),

    // ── Panier (authentifié) ───────────────────────────────────────────────
    obtenirPanier: () => client.obtenir<Panier>('/panier'),
    ajouterAuPanier: (idProduit: number, quantite: number) =>
      client.creer<Panier>('/panier/articles', { id_produit: idProduit, quantite }),
    mettreAJourArticlePanier: (idProduit: number, quantite: number) =>
      client.modifier<Panier>(`/panier/articles/${idProduit}`, { quantite }),
    supprimerArticlePanier: (idProduit: number) =>
      client.supprimer<Panier>(`/panier/articles/${idProduit}`),
  };
}
