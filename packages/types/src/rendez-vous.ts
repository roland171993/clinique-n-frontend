// ============================================================
// Types liés à la gestion des rendez-vous médicaux
// ============================================================

/** Statuts possibles d'un rendez-vous */
export type StatutRendezVous =
  | 'en_attente' | 'confirme' | 'termine' | 'annule' | 'absent';

/** Rendez-vous complet */
export interface RendezVous {
  id: number;
  patient_id: number;
  medecin_id: number;
  clinique_id: number;
  service_id: number;
  date_debut: string;
  date_fin: string;
  statut: StatutRendezVous;
  motif?: string;
  notes?: string;
  montant_total: number;
  montant_rembourse?: number;
  devise: string;
  code_promo_applique?: string;
  passerelle_paiement?: string;
  id_transaction?: string;
  created_at: string;
  updated_at: string;
}

/** Créneau horaire disponible */
export interface CreneauDisponible {
  heure_debut: string;
  heure_fin: string;
  medecin_id: number;
  clinique_id: number;
  service_id: number;
  disponible: boolean;
}

/** Paramètres pour rechercher des créneaux */
export interface ParametresRechercheCreneau {
  medecin_id: number;
  service_id: number;
  date: string;
  clinique_id?: number;
}

/** Données de création d'un rendez-vous */
export interface CreerRendezVousDto {
  medecin_id: number;
  clinique_id: number;
  service_id: number;
  date_debut: string;
  motif?: string;
  code_promo?: string;
  passerelle_paiement: 'stripe' | 'razorpay' | 'paypal' | 'paystack' | 'flutterwave';
}

/** Politique de remboursement (définie côté API) */
export const POLITIQUES_REMBOURSEMENT = [
  { heures_avant: 24, pourcentage: 100, libelle: 'Remboursement total (> 24h avant)' },
  { heures_avant: 6,  pourcentage: 50,  libelle: 'Remboursement 50% (6h–24h avant)' },
  { heures_avant: 0,  pourcentage: 0,   libelle: 'Aucun remboursement (< 6h avant)' },
] as const;
