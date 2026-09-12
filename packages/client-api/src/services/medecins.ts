import type { ClientApi } from '../client';
import type {
  ReponsePagee, ParametresPagination, ProfilMedecin, MiseAJourProfilMedecin,
  PatientDuMedecin, GainCommission, ResumeRevenusMedecin,
} from '@clinique-n/types';

export interface ParametresListeMedecins {
  page?: number | undefined;
  per_page?: number | undefined;
  id_clinique?: number | undefined;
  specialite?: string | undefined;
  id_ville?: number | undefined;
  min_fee?: number | undefined;
  max_fee?: number | undefined;
  search?: string | undefined;
}

/** Corps pour la création d'un médecin (POST /admin/cliniques/{id_clinique}/medecins). */
export interface CorpsCreationMedecin {
  id_utilisateur: number;
  specialite?: string | undefined;
  qualification?: string | undefined;
  annees_experience?: number | undefined;
  honoraires_consultation?: number | undefined;
  montant_avance?: number | undefined;
}

export function creerServiceMedecins(client: ClientApi) {
  return {
    listerMedecins: (p: ParametresListeMedecins) =>
      client.obtenir<ReponsePagee<ProfilMedecin>>(
        '/medecins',
        p as Record<string, string | number | boolean | undefined | null>,
      ),
    // NOTE: le backend (GET /medecins) ne renvoie que id_utilisateur/id_clinique — pas de nom,
    // photo, ville ou avis agrégés. ProfilMedecin ci-dessus reflète le DoctorSchema réel.
    rechercherMedecins: (p: ParametresPagination & { specialite?: string; ville?: string; clinique_id?: number }) =>
      client.obtenir<ReponsePagee<ProfilMedecin>>('/medecins', {
        page: p.page, per_page: p.taille_page, specialite: p.specialite,
        id_ville: p.ville, id_clinique: p.clinique_id,
      }),
    obtenirMedecin: (id: number) => client.obtenir<ProfilMedecin>(`/medecins/${id}`),
    // Endpoint réel ajouté côté backend : GET/PUT /medecins/moi (médecin connecté uniquement).
    obtenirMonProfil: () => client.obtenir<ProfilMedecin>('/medecins/moi'),
    mettreAJourMonProfil: (donnees: MiseAJourProfilMedecin) =>
      client.remplacer<ProfilMedecin>('/medecins/moi', donnees),
    // Patients distincts du médecin connecté — dérivés de ses rendez-vous (GET /medecin/patients).
    obtenirMesPatients: (p: ParametresPagination) =>
      client.obtenir<ReponsePagee<PatientDuMedecin>>('/medecin/patients', {
        page: p.page, per_page: p.taille_page,
      }),
    // Revenus réels : liste paginée des commissions par rendez-vous + résumé agrégé.
    // (il n'existe pas de découpage par « période » côté backend — pas de /medecins/moi/revenus).
    obtenirMesRevenus: (p: ParametresPagination) =>
      client.obtenir<ReponsePagee<GainCommission>>('/medecin/revenus', {
        page: p.page, per_page: p.taille_page,
      }),
    obtenirResumeRevenus: () => client.obtenir<ResumeRevenusMedecin>('/medecin/revenus/resume'),

    // ── Admin ──────────────────────────────────────────────────────────────
    creerMedecin: (idClinique: number, corps: CorpsCreationMedecin) =>
      client.creer<ProfilMedecin>(`/admin/cliniques/${idClinique}/medecins`, corps),
    mettreAJourMedecin: (id: number, corps: MiseAJourProfilMedecin) =>
      client.remplacer<ProfilMedecin>(`/admin/medecins/${id}`, corps),
    supprimerMedecin: (id: number) => client.supprimer<void>(`/admin/medecins/${id}`),
    basculerDisponibiliteMedecin: (id: number, estDisponible: boolean) =>
      client.modifier<ProfilMedecin>(`/admin/medecins/${id}/disponibilite`, {
        est_disponible: estDisponible,
      }),
  };
}
