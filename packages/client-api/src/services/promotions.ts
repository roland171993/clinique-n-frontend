import type { ClientApi } from '../client';
import type { ReponsePagee } from '@clinique-n/types';

/** Code promo — reflète PromotionSchema du backend Python. */
export interface Promotion {
  id: number;
  code: string;
  nom: string;
  type: string; // 'percentage' | 'fixed'
  valeur: string;
  montant_min_commande: string | null;
  remise_maximale: string | null;
  limite_utilisation: number | null;
  compteur_utilisation: number;
  debut_le: string | null;
  expire_le: string | null;
  est_actif: boolean;
  applicable_a: string;
  created_at: string;
}

/** Corps pour créer/modifier une promotion (POST/PUT /admin/promotions). */
export interface CorpsPromotion {
  code: string;
  nom: string;
  type: string;
  valeur: number;
  montant_min_commande?: number | null;
  remise_maximale?: number | null;
  limite_utilisation?: number | null;
  debut_le?: string | null;
  expire_le?: string | null;
  est_actif?: boolean;
  applicable_a?: string;
}

interface ParametresListePromotions {
  page?: number;
  per_page?: number;
}

export function creerServicePromotions(client: ClientApi) {
  return {
    listerPromotions: (p: ParametresListePromotions) =>
      client.obtenir<ReponsePagee<Promotion>>(
        '/admin/promotions',
        p as Record<string, string | number | boolean | undefined | null>,
      ),
    obtenirPromotion: (id: number) => client.obtenir<Promotion>(`/admin/promotions/${id}`),
    creerPromotion: (corps: CorpsPromotion) =>
      client.creer<Promotion>('/admin/promotions', corps),
    mettreAJourPromotion: (id: number, corps: CorpsPromotion) =>
      client.remplacer<Promotion>(`/admin/promotions/${id}`, corps),
    supprimerPromotion: (id: number) => client.supprimer<void>(`/admin/promotions/${id}`),
  };
}
