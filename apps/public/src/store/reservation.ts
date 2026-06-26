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

interface EtatReservation {
  etapeActuelle: EtapeReservation;
  medecinId: number | null;
  nomMedecin: string | null;
  serviceId: number | null;
  nomService: string | null;
  prixService: number | null;
  dateSelectionnee: string | null;
  heureSelectionnee: string | null;
  motifConsultation: string;
  codePromo: string;
  passerelleId: 'stripe' | 'paypal' | 'paystack' | 'flutterwave' | 'razorpay' | null;
  idRendezVousCreee: number | null;

  /** Actions */
  definirMedecin: (id: number, nom: string) => void;
  definirService: (id: number, nom: string, prix: number) => void;
  definirCreneau: (date: string, heure: string) => void;
  definirMotif: (motif: string) => void;
  definirCodePromo: (code: string) => void;
  definirPasserelle: (id: EtatReservation['passerelleId']) => void;
  definirRendezVousCreee: (id: number) => void;
  allerEtape: (etape: EtapeReservation) => void;
  reinitialiser: () => void;
}

const etatInitial = {
  etapeActuelle: 'selection-medecin' as EtapeReservation,
  medecinId: null, nomMedecin: null, serviceId: null,
  nomService: null, prixService: null, dateSelectionnee: null,
  heureSelectionnee: null, motifConsultation: '',
  codePromo: '', passerelleId: null, idRendezVousCreee: null,
};

/** Store du tunnel de réservation patient */
export const useStoreReservation = create<EtatReservation>((set) => ({
  ...etatInitial,
  definirMedecin: (id, nom) => set({ medecinId: id, nomMedecin: nom, etapeActuelle: 'selection-service' }),
  definirService: (id, nom, prix) => set({ serviceId: id, nomService: nom, prixService: prix, etapeActuelle: 'selection-creneau' }),
  definirCreneau: (date, heure) => set({ dateSelectionnee: date, heureSelectionnee: heure, etapeActuelle: 'informations-patient' }),
  definirMotif: (motif) => set({ motifConsultation: motif }),
  definirCodePromo: (code) => set({ codePromo: code }),
  definirPasserelle: (id) => set({ passerelleId: id }),
  definirRendezVousCreee: (id) => set({ idRendezVousCreee: id, etapeActuelle: 'confirmation' }),
  allerEtape: (etape) => set({ etapeActuelle: etape }),
  reinitialiser: () => set(etatInitial),
}));
