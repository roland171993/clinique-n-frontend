// ============================================================
// Types génériques pour les réponses de l'API Python FastAPI
// ============================================================

/** Réponse paginée standard de l'API */
export interface ReponsePagee<T> {
  donnees: T[];
  total: number;
  page: number;
  taille_page: number;
  nombre_pages: number;
}

/** Réponse standard de l'API */
export interface ReponseApi<T = void> {
  succes: boolean;
  message: string;
  donnees?: T;
  erreurs?: ErreurValidation[];
}

/** Erreur de validation de champ */
export interface ErreurValidation {
  champ: string;
  message: string;
  valeur_recue?: unknown;
}

/** Codes d'erreur métier */
export enum CodeErreurApi {
  NON_AUTORISE = 'NON_AUTORISE',
  ACCES_REFUSE = 'ACCES_REFUSE',
  RESSOURCE_INTROUVABLE = 'RESSOURCE_INTROUVABLE',
  VALIDATION_ECHOUEE = 'VALIDATION_ECHOUEE',
  CONFLIT = 'CONFLIT',
  ERREUR_SERVEUR = 'ERREUR_SERVEUR',
  LIMITE_ATTEINTE = 'LIMITE_ATTEINTE',
}

/** Paramètres de pagination communs */
export interface ParametresPagination {
  page?: number;
  taille_page?: number;
  tri?: string;
  ordre?: 'asc' | 'desc';
  recherche?: string;
}
