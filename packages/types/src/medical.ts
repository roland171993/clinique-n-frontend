// ============================================================
// Types médicaux — données chiffrées AES-256 côté serveur
// ============================================================

/** Consultation médicale (Encounter) */
export interface Consultation {
  id: number;
  rendez_vous_id: number;
  patient_id: number;
  medecin_id: number;
  motif: string;
  symptomes: string;       // Données déchiffrées par l'API
  diagnostic: string;      // Données déchiffrées par l'API
  plan_traitement: string; // Données déchiffrées par l'API
  notes_suivi?: string;
  ordonnances: Ordonnance[];
  signes_vitaux?: SignesVitaux;
  created_at: string;
}

/** Ordonnance médicale */
export interface Ordonnance {
  id: number;
  consultation_id: number;
  medicaments: LigneMedicament[];
  instructions?: string;
  date_emission: string;
  valide_jusqu_au?: string;
}

/** Ligne de médicament */
export interface LigneMedicament {
  nom_medicament: string;
  dosage: string;
  frequence: string;
  duree: string;
  instructions_speciales?: string;
}

/** Signes vitaux du patient */
export interface SignesVitaux {
  id: number;
  patient_id: number;
  consultation_id?: number;
  poids_kg?: number;
  tension_systolique?: number;
  tension_diastolique?: number;
  frequence_cardiaque_bpm?: number;
  temperature_celsius?: number;
  glycemie_mg_dl?: number;
  saturation_o2_pourcent?: number;
  taille_cm?: number;
  imc?: number; // Calculé automatiquement par l'API
  date_mesure: string;
}

/** Facture médicale */
export interface Facture {
  id: number;
  numero_facture: string;
  patient_id: number;
  rendez_vous_id: number;
  lignes: LigneFacture[];
  sous_total: number;
  montant_taxe: number;
  remise: number;
  montant_total: number;
  devise: string;
  statut: StatutFacture;
  date_emission: string;
  url_pdf?: string;
}

/** Statut d'une facture */
export type StatutFacture = 'brouillon' | 'emise' | 'payee' | 'annulee' | 'remboursee';

/** Ligne de facturation */
export interface LigneFacture {
  description: string;
  quantite: number;
  prix_unitaire: number;
  taux_tva: number;
  total_ht: number;
  total_ttc: number;
}
