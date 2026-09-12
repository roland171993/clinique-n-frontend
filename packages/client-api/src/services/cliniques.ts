import type { ClientApi } from '../client';
import type { ReponsePagee } from '@clinique-n/types';

/** Reflète ClinicSchema du backend (app/modules/clinic/api/schemas.py) — noms de champs réels. */
export interface Clinique {
  id: number;
  id_proprietaire: number;
  nom: string;
  identifiant_url: string;
  description?: string | null;
  adresse?: string | null;
  id_ville?: number | null;
  telephone?: string | null;
  courriel?: string | null;
  site_web?: string | null;
  logo?: string | null;
  image_couverture?: string | null;
  est_actif: boolean;
  est_mis_en_avant: boolean;
  latitude?: number | null;
  longitude?: number | null;
  taux_commission: string;
  created_at: string;
  updated_at: string;
}

export interface ParametresListeCliniques {
  page?: number | undefined;
  per_page?: number | undefined;
  id_ville?: number | undefined;
  id_categorie?: number | undefined;
  search?: string | undefined;
  est_mis_en_avant?: boolean | undefined;
}

/** Corps pour la création d'une clinique (POST /admin/cliniques). */
export interface CorpsCreationClinique {
  id_proprietaire: number;
  nom: string;
  identifiant_url: string;
  description?: string | undefined;
  adresse?: string | undefined;
  id_ville?: number | undefined;
  telephone?: string | undefined;
  courriel?: string | undefined;
  site_web?: string | undefined;
  logo?: string | undefined;
  image_couverture?: string | undefined;
  latitude?: number | undefined;
  longitude?: number | undefined;
  taux_commission?: number | undefined;
}

/** Corps pour la mise à jour d'une clinique (PUT /admin/cliniques/{id}). */
export type CorpsMiseAJourClinique = Partial<
  Omit<CorpsCreationClinique, 'id_proprietaire'>
> & { est_actif?: boolean | undefined; est_mis_en_avant?: boolean | undefined };

export function creerServiceCliniques(client: ClientApi) {
  return {
    listerCliniques: (p: ParametresListeCliniques) =>
      client.obtenir<ReponsePagee<Clinique>>(
        '/cliniques',
        p as Record<string, string | number | boolean | undefined | null>,
      ),
    obtenirClinique: (identifiantUrl: string) =>
      client.obtenir<Clinique>(`/cliniques/${identifiantUrl}`),
    // NOTE: le backend n'expose pas de /cliniques/rechercher — la recherche se fait
    // via le paramètre `search` du listing paginé GET /cliniques.
    rechercherCliniques: (requete: string) =>
      client.obtenir<ReponsePagee<Clinique>>('/cliniques', { search: requete }),

    // ── Admin ──────────────────────────────────────────────────────────────
    // GET /admin/cliniques (distinct du listing public GET /cliniques) : inclut
    // les cliniques désactivées, sinon elles deviennent invisibles/impossibles
    // à réactiver une fois basculées inactives depuis l'admin.
    listerCliniquesAdmin: (p: ParametresListeCliniques) =>
      client.obtenir<ReponsePagee<Clinique>>(
        '/admin/cliniques',
        p as Record<string, string | number | boolean | undefined | null>,
      ),
    creerClinique: (corps: CorpsCreationClinique) =>
      client.creer<Clinique>('/admin/cliniques', corps),
    mettreAJourClinique: (id: number, corps: CorpsMiseAJourClinique) =>
      client.remplacer<Clinique>(`/admin/cliniques/${id}`, corps),
    supprimerClinique: (id: number) =>
      client.supprimer<void>(`/admin/cliniques/${id}`),
    basculerActiviteClinique: (id: number) =>
      client.modifier<Clinique>(`/admin/cliniques/${id}/basculer`, {}),
  };
}
