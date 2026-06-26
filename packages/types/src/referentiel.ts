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

/** Langue supportée */
export interface Langue {
  id: number;
  code: string;      // ex: 'fr', 'en', 'ar'
  nom: string;
  direction: 'ltr' | 'rtl';
  est_defaut: boolean;
  est_active: boolean;
}

/** Devise */
export interface Devise {
  id: number;
  code: string;      // ex: 'EUR', 'USD', 'XOF'
  symbole: string;   // ex: '€', '$', 'CFA'
  position: 'avant' | 'apres';
  est_defaut: boolean;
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
