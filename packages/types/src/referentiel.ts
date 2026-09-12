// ============================================================
// Types de référentiel (données de base du système)
// ============================================================

/** Pays */
export interface Pays {
  id: number;
  nom: string;
  iso2: string;
  iso3: string;
  indicatif_telephone: string;
  drapeau?: string;
}

/** Région / État */
export interface Region {
  id: number;
  nom: string;
  pays_id: number;
}

/** Ville */
export interface Ville {
  id: number;
  nom: string;
  region_id: number;
  latitude?: number;
  longitude?: number;
}

/**
 * Langue supportée — reflète LanguageSchema
 * (python-api/app/modules/langue/api/schemas.py).
 */
export interface Langue {
  id: number;
  nom: string;
  code: string;      // ex: 'fr', 'en', 'ar'
  nom_natif: string | null;
  drapeau: string | null;
  est_defaut: boolean;
  sens_ecriture: 'ltr' | 'rtl';
}

/** Corps de création/mise à jour d'une langue (admin). */
export interface CorpsLangue {
  nom: string;
  code: string;
  nom_natif?: string | null;
  drapeau?: string | null;
  est_defaut?: boolean;
  est_actif?: boolean;
  sens_ecriture?: 'ltr' | 'rtl';
}

/**
 * Devise — reflète CurrencySchema
 * (python-api/app/modules/devise/api/schemas.py).
 */
export interface Devise {
  id: number;
  nom: string;
  code: string;      // ex: 'EUR', 'USD', 'XAF'
  symbole: string;   // ex: '€', '$', 'FCFA'
  taux_change: string;
  est_defaut: boolean;
}

/** Corps de création/mise à jour d'une devise (admin). */
export interface CorpsDevise {
  nom: string;
  code: string;
  symbole: string;
  taux_change?: string | number;
  est_defaut?: boolean;
  est_actif?: boolean;
}

/**
 * Taxe — reflète TaxSchema (python-api/app/modules/taxe/api/schemas.py).
 */
export interface Taxe {
  id: number;
  nom: string;
  tarif: string;
  type: string;
  id_pays: number | null;
  est_defaut: boolean;
  est_actif: boolean;
  created_at: string;
}

/** Corps de création/mise à jour d'une taxe (admin). */
export interface CorpsTaxe {
  nom: string;
  tarif: string | number;
  type?: string;
  id_pays?: number | null;
  est_defaut?: boolean;
  est_actif?: boolean;
}

/**
 * Paramètre système générique — reflète SettingSchema
 * (python-api/app/modules/constante/api/schemas.py).
 */
export interface ParametreSysteme {
  id: number;
  cle: string;
  valeur: unknown;
  type: 'text' | 'number' | 'boolean' | 'json';
  groupe: string | null;
  est_public: boolean;
}

/** Article de blog */
export interface ArticleBlog {
  id: number;
  titre: string;
  slug: string;
  contenu: string;
  extrait?: string;
  image_principale?: string;
  categorie_id?: number;
  statut: 'publie' | 'brouillon';
  created_at: string;
}

/** Question FAQ */
export interface QuestionFaq {
  id: number;
  question: string;
  reponse: string;
  categorie?: string;
  ordre: number;
  est_active: boolean;
}

/** Page statique (CMS) */
export interface PageStatique {
  id: number;
  titre: string;
  slug: string;
  contenu: string;
  est_active: boolean;
}

/** Slider / Bannière */
export interface Slider {
  id: number;
  titre?: string;
  image: string;
  lien?: string;
  ordre: number;
  est_actif: boolean;
}
