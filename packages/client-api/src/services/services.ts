import type { ClientApi } from '../client';
import type { ReponsePagee } from '@clinique-n/types';

/** Reflète ServiceSchema du backend (app/modules/service/api/schemas.py) — noms de champs réels. */
export interface ServiceOffert {
  id: number;
  id_prestataire: number;
  id_categorie: number | null;
  nom: string;
  identifiant_url: string;
  description: string | null;
  short_description: string | null;
  prix: string;
  prix_remise: string | null;
  effective_price: string;
  is_discounted: boolean;
  duree_minutes: number;
  est_actif: boolean;
  est_mis_en_avant: boolean;
  service_domicile: boolean;
  max_membres: number;
  note_moyenne: number | null;
  review_count: number;
  rating_display: string;
  created_at: string;
  updated_at: string;
}

export interface ParametresListeServices {
  page?: number;
  per_page?: number;
  id_categorie?: number;
  search?: string;
  service_domicile?: boolean;
  min_price?: number;
  max_price?: number;
}

/** Service client-api — Services proposés (GET /services, module "service" — distinct des services de clinique admin). */
export function creerServiceServices(client: ClientApi) {
  return {
    listerServices: (p: ParametresListeServices) =>
      client.obtenir<ReponsePagee<ServiceOffert>>('/services', p),
    obtenirService: (identifiantUrl: string) =>
      client.obtenir<ServiceOffert>(`/services/${identifiantUrl}`),
  };
}
