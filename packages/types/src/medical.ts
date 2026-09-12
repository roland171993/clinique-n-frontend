// ============================================================
// Types médicaux — reflètent les schémas Pydantic réels du backend
// (python-api/app/modules/consultation, signe_vital, commission, clinic)
// ============================================================

/** Statut d'une consultation (Encounter) — valeurs réelles du backend. */
export type StatutConsultation = 'open' | 'closed';

/**
 * Consultation médicale (Encounter) — reflète EncounterSchema
 * (python-api/app/modules/consultation/api/schemas.py).
 * Il n'y a pas de champ motif/symptomes/diagnostic sur l'Encounter lui-même :
 * ces données vivent dans le rapport médical séparé (MedicalReport).
 */
export interface Consultation {
  id: number;
  id_medecin: number;
  id_patient: number;
  id_rendez_vous?: number | null;
  motif_principal?: string | null;
  date_consultation: string;
  date_suivi?: string | null;
  notes_suivi?: string | null;
  statut: StatutConsultation;
  created_at: string;
  updated_at: string;
}

/** Rapport médical d'une consultation — reflète MedicalReportSchema. */
export interface RapportMedical {
  id: number;
  id_consultation: number;
  symptomes?: string | null;
  diagnostic?: string | null;
  traitement?: string | null;
  tension_arterielle?: string | null;
  temperature?: string | null;
  poids?: string | null;
  notes_complementaires?: string | null;
  created_at: string;
  updated_at: string;
}

/** Ordonnance médicale (Prescription) — reflète PrescriptionSchema. */
export interface Ordonnance {
  id: number;
  id_consultation: number;
  nom_medicament: string;
  posologie?: string | null;
  frequence?: string | null;
  duree_jours?: number | null;
  instructions?: string | null;
  est_chronique: boolean;
  created_at: string;
  updated_at: string;
}

/**
 * Signes vitaux — reflète VitalSignsSchema (python-api/app/modules/signe_vital/api/schemas.py).
 * Les montants Decimal (temperature, poids, taille, glycemie) sont sérialisés en string par Pydantic.
 */
export interface SignesVitaux {
  id: number;
  id_patient: number;
  enregistre_par?: number | null;
  id_rendez_vous?: number | null;
  tension_systolique?: number | null;
  tension_diastolique?: number | null;
  frequence_cardiaque?: number | null;
  temperature?: string | null;
  poids?: string | null;
  taille?: string | null;
  saturation_oxygene?: number | null;
  glycemie?: string | null;
  notes?: string | null;
  enregistre_le: string;
  created_at: string;
  bmi?: number | null;
}

/**
 * Résumé d'un patient vu par le médecin connecté — reflète DoctorPatientSummary
 * (python-api/app/modules/rendez_vous/api/schemas.py, endpoint GET /medecin/patients).
 * Dérivé des rendez-vous du médecin : il n'existe pas de module « patient » dédié côté API.
 */
export interface PatientDuMedecin {
  id_patient: number;
  nom: string;
  courriel: string;
  telephone?: string | null;
  nombre_rdv: number;
  dernier_rdv: string;
  dernier_statut: string;
}

/**
 * Profil médecin — reflète DoctorSchema (python-api/app/modules/clinic/api/schemas.py).
 * Champs réels uniquement : pas de nom/prénom/photo/biographie sur medecins (ces infos
 * vivent sur le compte utilisateur lié).
 */
export interface ProfilMedecin {
  id: number;
  id_utilisateur: number;
  id_clinique: number;
  specialite?: string | null;
  qualification?: string | null;
  annees_experience: number;
  honoraires_consultation: string;
  montant_avance: string;
  est_disponible: boolean;
  note_moyenne?: number | null;
  created_at: string;
  updated_at: string;
}

/** Mise à jour du profil médecin — reflète DoctorUpdateSchema. */
export interface MiseAJourProfilMedecin {
  specialite?: string;
  qualification?: string;
  annees_experience?: number;
  honoraires_consultation?: number;
  montant_avance?: number;
  est_disponible?: boolean;
}

/** Gain de commission sur un rendez-vous — reflète CommissionEarningSchema. */
export interface GainCommission {
  id: number;
  id_rendez_vous: number;
  id_clinique: number;
  id_medecin: number;
  montant_rdv: string;
  taux_commission: string;
  montant_commission: string;
  gain_medecin: string;
  statut: string;
  paye_le?: string | null;
  created_at: string;
  updated_at: string;
}

/** Résumé des revenus du médecin — reflète DoctorEarningsSummarySchema. */
export interface ResumeRevenusMedecin {
  total_rdv: number;
  montant_brut: number;
  total_commissions: number;
  montant_net: number;
}

/**
 * Facture médicale — reflète BillingRecordSchema
 * (python-api/app/modules/facturation/api/schemas.py, `GET /mes-factures`).
 * Les montants Decimal sont sérialisés en string par Pydantic.
 */
export interface Facture {
  id: number;
  id_rendez_vous: number;
  id_patient: number;
  reference: string;
  sous_total: string;
  montant_remise: string;
  montant_taxe: string;
  total: string;
  statut: StatutFacture;
  items: LigneFacture[];
  date_echeance: string | null;
  paye_le: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

/** Statut d'une facture — valeurs réelles renvoyées par le backend (anglais). */
export type StatutFacture = 'draft' | 'issued' | 'paid' | 'cancelled';

/** Statistiques de facturation — reflète BillingStatsSchema (GET /admin/facturation/statistiques). */
export interface StatistiquesFacturation {
  total_paid: number;
  total_issued: number;
  counts_by_status: Record<string, number>;
}

/** Ligne de facturation — reflète BillingItemSchema. */
export interface LigneFacture {
  id: number;
  id_facture: number;
  description: string;
  quantite: number;
  prix_unitaire: string;
  sous_total: string;
  taux_taxe: string;
  created_at: string;
  updated_at: string;
}
