// ============================================================
// Types liés à la gestion des rendez-vous médicaux
// ============================================================

/** Statuts possibles d'un rendez-vous — valeurs réelles de AppointmentStatus (backend), pas de traduction. */
export type StatutRendezVous =
  | 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';

/** Type de rendez-vous — valeurs réelles de AppointmentType (backend). */
export type TypeRendezVous = 'in_person' | 'teleconsultation';

/** Statut de paiement — valeurs réelles de PaymentStatus (backend). */
export type StatutPaiementRendezVous = 'pending' | 'partial' | 'paid' | 'refunded';

/**
 * Rendez-vous complet — reflète AppointmentResponse (python-api/app/modules/rendez_vous/api/schemas.py).
 * Il n'y a pas de service_id sur un rendez-vous : les services ne sont pas liés aux RDV côté backend.
 * `montant`/`montant_avance` sont des Decimal sérialisés en string par Pydantic.
 */
export interface RendezVous {
  id: number;
  reference: string;
  id_clinique: number;
  id_medecin: number;
  id_patient: number;
  programme_le: string;
  duree_minutes: number;
  statut: StatutRendezVous;
  type: TypeRendezVous;
  montant: string;
  montant_avance: string;
  statut_paiement: StatutPaiementRendezVous;
  passerelle_paiement?: string | null;
  notes?: string | null;
  motif_annulation?: string | null;
  est_suivi: boolean;
  id_rdv_parent?: number | null;
  created_at: string;
  updated_at: string;
}

/**
 * Créneaux disponibles pour un médecin à une date donnée — reflète AvailableSlotsSchema
 * (python-api/app/modules/clinic/api/schemas.py). L'endpoint réel (GET /medecins/{id}/creneaux)
 * renvoie un seul objet avec la liste des créneaux, pas un tableau de créneaux individuels.
 */
export interface CreneauxDisponibles {
  id_medecin: number;
  date: string;
  slots: string[];
}

/** Paramètres pour rechercher des créneaux — l'endpoint réel ne filtre que par date. */
export interface ParametresRechercheCreneau {
  medecin_id: number;
  date: string;
}

/**
 * Données de création d'un rendez-vous — reflète BookAppointmentRequest
 * (python-api/app/modules/rendez_vous/api/schemas.py).
 */
export interface CreerRendezVousDto {
  id_clinique: number;
  id_medecin: number;
  programme_le: string;
  type?: TypeRendezVous;
  passerelle_paiement?: string;
  notes?: string;
  est_suivi?: boolean;
  id_rdv_parent?: number;
  honoraires_consultation?: number;
  session_duration?: number;
}

/** Politique de remboursement (définie côté API) */
export const POLITIQUES_REMBOURSEMENT = [
  { heures_avant: 24, pourcentage: 100, libelle: 'Remboursement total (> 24h avant)' },
  { heures_avant: 6,  pourcentage: 50,  libelle: 'Remboursement 50% (6h–24h avant)' },
  { heures_avant: 0,  pourcentage: 0,   libelle: 'Aucun remboursement (< 6h avant)' },
] as const;
