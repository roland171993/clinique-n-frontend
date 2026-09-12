// ============================================================
// Constantes d'authentification et de routage
// ============================================================

/** Durée de vie du jeton d'accès en secondes (30 minutes) */
export const DUREE_JETON_ACCES = 30 * 60;

/** Durée de vie du jeton de rafraîchissement en jours (7 jours) */
export const DUREE_JETON_RAFRAICHISSEMENT = 7;

/** Seuil de rafraîchissement préventif (5 minutes avant expiration) */
export const SEUIL_RAFRAICHISSEMENT_PREVENTIF = 5 * 60;

/** Clé de stockage du jeton dans le localStorage (dev uniquement) */
export const CLE_STOCKAGE_JETON = 'clinique_n_jeton';

/** Route de connexion */
export const ROUTE_CONNEXION = '/connexion';

/** Route de tableau de bord après connexion */
export const ROUTE_TABLEAU_DE_BORD = '/tableau-de-bord';

/** Route d'accès refusé */
export const ROUTE_ACCES_REFUSE = '/acces-refuse';

/** Préfixes de routes protégées par rôle */
export const PREFIXES_ROUTES_PROTEGEES: Record<string, string[]> = {
  '/admin': ['admin', 'super-admin'],
  '/medecin': ['doctor', 'admin', 'super-admin'],
  '/clinique': ['receptionist', 'admin', 'super-admin'],
  '/mon-compte': ['patient', 'admin', 'super-admin'],
  '/tableau-de-bord': ['admin', 'super-admin', 'doctor', 'receptionist', 'patient'],
};
