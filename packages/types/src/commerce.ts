// ============================================================
// Types liés au module commerce
// ============================================================

/** Service médical tarifé */
export interface ServiceMedical {
  id: number;
  nom: string;
  description?: string;
  duree_minutes: number;
  prix: number;
  devise: string;
  type_tarif: 'fixe' | 'variable' | 'par_session';
  est_actif: boolean;
  medecins_ids: number[];
  cliniques_ids: number[];
  created_at: string;
}

/** Produit médical (médicament / matériel) */
export interface Produit {
  id: number;
  nom: string;
  description?: string;
  prix_ht: number;
  prix_ttc: number;
  taux_tva: number;
  stock: number;
  alerte_stock_bas: number;
  categorie_id: number;
  marque_id?: number;
  images: string[];
  est_actif: boolean;
  slug: string;
}

/** Code promotionnel */
export interface CodePromo {
  id: number;
  code: string;
  type: 'pourcentage' | 'montant_fixe';
  valeur: number;
  montant_minimum?: number;
  limite_utilisation?: number;
  utilisation_actuelle: number;
  date_debut: string;
  date_fin?: string;
  est_actif: boolean;
}

/** Portefeuille électronique du patient */
export interface Portefeuille {
  id: number;
  patient_id: number;
  solde: number;
  devise: string;
}

/** Transaction de portefeuille */
export interface TransactionPortefeuille {
  id: number;
  portefeuille_id: number;
  type: 'credit' | 'debit';
  montant: number;
  motif: string;
  reference?: string;
  created_at: string;
}

/** Abonnement patient */
export interface Abonnement {
  id: number;
  patient_id: number;
  plan_id: number;
  nom_plan: string;
  date_debut: string;
  date_expiration: string;
  statut: 'actif' | 'expire' | 'suspendu' | 'annule';
  renouvellement_auto: boolean;
}
