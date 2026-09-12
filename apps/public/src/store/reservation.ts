// ============================================================
// Store Zustand — Tunnel de réservation de rendez-vous
// Conserve les données entre les étapes du parcours patient
// ============================================================

import { create } from 'zustand';

/** Étapes du tunnel de réservation */
export type EtapeReservation =
  | 'selection-medecin'
  | 'selection-service'
  | 'selection-creneau'
  | 'informations-patient'
  | 'paiement'
  | 'confirmation';

/**
 * Passerelle de paiement — string libre côté backend (BookAppointmentRequest.passerelle_paiement
 * est un Optional[str]), aucune intégration réelle n'est requise : « especes » = paiement différé
 * sur place, auquel cas on omet le champ à l'appel API.
 */
export type PasserellePaiement = 'stripe' | 'paypal' | 'especes';

interface EtatReservation {
  etapeActuelle: EtapeReservation;

  // Étape 1 — Médecin (GET /medecins → DoctorSchema, pas de nom disponible côté API)
  medecinId: number | null;
  idClinique: number | null;
  labelMedecin: string | null;
  honorairesConsultation: number | null;

  // Étape 2 — Service (GET /services → ServiceSchema, informatif — non lié au RDV côté backend)
  serviceId: number | null;
  nomService: string | null;
  prixService: number | null;

  // Étape 3 — Créneau (GET /medecins/{id}/creneaux → un ISO datetime réel)
  creneauISO: string | null;
  motifConsultation: string;

  // Étape 4 — Paiement
  passerelleId: PasserellePaiement | null;

  // Étape 5 — Confirmation
  idRendezVousCreee: number | null;
  referenceRendezVousCreee: string | null;

  /** Actions */
  definirMedecin: (id: number, idClinique: number, label: string, honoraires: number) => void;
  definirService: (id: number | null, nom: string | null, prix: number | null) => void;
  definirCreneau: (creneauISO: string) => void;
  definirMotif: (motif: string) => void;
  definirPasserelle: (id: PasserellePaiement | null) => void;
  definirRendezVousCreee: (id: number, reference: string) => void;
  allerEtape: (etape: EtapeReservation) => void;
  reinitialiser: () => void;
}

const etatInitial = {
  etapeActuelle: 'selection-medecin' as EtapeReservation,
  medecinId: null, idClinique: null, labelMedecin: null, honorairesConsultation: null,
  serviceId: null, nomService: null, prixService: null,
  creneauISO: null, motifConsultation: '',
  passerelleId: null, idRendezVousCreee: null, referenceRendezVousCreee: null,
};

/** Store du tunnel de réservation patient */
export const useStoreReservation = create<EtatReservation>((set) => ({
  ...etatInitial,
  definirMedecin: (id, idClinique, label, honoraires) =>
    set({ medecinId: id, idClinique, labelMedecin: label, honorairesConsultation: honoraires, etapeActuelle: 'selection-service' }),
  definirService: (id, nom, prix) => set({ serviceId: id, nomService: nom, prixService: prix, etapeActuelle: 'selection-creneau' }),
  definirCreneau: (creneauISO) => set({ creneauISO, etapeActuelle: 'paiement' }),
  definirMotif: (motif) => set({ motifConsultation: motif }),
  definirPasserelle: (id) => set({ passerelleId: id }),
  definirRendezVousCreee: (id, reference) => set({ idRendezVousCreee: id, referenceRendezVousCreee: reference, etapeActuelle: 'confirmation' }),
  allerEtape: (etape) => set({ etapeActuelle: etape }),
  reinitialiser: () => set(etatInitial),
}));
