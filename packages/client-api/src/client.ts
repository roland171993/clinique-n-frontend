// ============================================================
// Client HTTP de base — Clinique N API Python FastAPI
// Gère : JWT, retry, erreurs normalisées, pagination
// ============================================================

import type { ReponseApi } from '@clinique-n/types';

/** Configuration du client API */
export interface ConfigurationClientApi {
  urlBase: string;
  versionApi?: string;
  obtenirJetonAcces?: () => string | null | Promise<string | null>;
  onJetonExpire?: () => void | Promise<void>;
  onErreurReseau?: (erreur: Error) => void;
}

/** Erreur personnalisée de l'API Clinique N */
export class ClientApiError extends Error {
  constructor(
    public readonly codeStatut: number,
    public readonly codeErreur: string,
    message: string,
    public readonly erreursValidation?: Array<{ champ: string; message: string }>,
  ) {
    super(message);
    this.name = 'ErreurClientApi';
  }
}

/** Options d'une requête */
interface OptionsRequete extends Omit<RequestInit, 'body'> {
  corps?: unknown;
  parametres?: Record<string, string | number | boolean | undefined | null>;
  avecAuthentification?: boolean;
}

/**
 * Crée une instance du client API centralisé
 */
export function creerClientApi(config: ConfigurationClientApi) {
  const urlApi = `${config.urlBase}/${config.versionApi ?? 'v1'}`;

  /** Construire l'URL avec les paramètres de requête */
  function construireUrl(chemin: string, parametres?: OptionsRequete['parametres']): string {
    const url = new URL(`${urlApi}${chemin}`);
    if (parametres) {
      Object.entries(parametres).forEach(([cle, valeur]) => {
        if (valeur !== undefined && valeur !== null) {
          url.searchParams.set(cle, String(valeur));
        }
      });
    }
    return url.toString();
  }

  /** Exécuter une requête HTTP */
  async function executerRequete<T>(chemin: string, options: OptionsRequete = {}): Promise<T> {
    const { corps, parametres, avecAuthentification = true, ...optsNatives } = options;

    const entetes: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    if (avecAuthentification) {
      const jeton = await Promise.resolve(config.obtenirJetonAcces?.());
      if (jeton) {
        entetes['Authorization'] = `Bearer ${jeton}`;
      }
    }

    let reponse: Response;
    try {
      reponse = await fetch(construireUrl(chemin, parametres), {
        ...optsNatives,
        headers: entetes,
        body: corps !== undefined ? JSON.stringify(corps) : undefined,
      });
    } catch (erreur) {
      const erreurReseau = new Error(`Erreur réseau : ${String(erreur)}`);
      config.onErreurReseau?.(erreurReseau);
      throw erreurReseau;
    }

    if (reponse.status === 401) {
      await Promise.resolve(config.onJetonExpire?.());
      throw new ClientApiError(401, 'NON_AUTORISE', 'Session expirée. Veuillez vous reconnecter.');
    }

    if (reponse.status === 204) {
      return undefined as T;
    }

    const donnees = await reponse.json() as ReponseApi<T> | T;

    if (!reponse.ok) {
      const enveloppeErreur = donnees as ReponseApi<T>;
      throw new ClientApiError(
        reponse.status,
        enveloppeErreur.message ?? 'ERREUR_INCONNUE',
        enveloppeErreur.message ?? 'Une erreur est survenue',
        enveloppeErreur.erreurs,
      );
    }

    // Le backend Python (FastAPI) renvoie la ressource directement,
    // sans enveloppe { succes, message, donnees }. On ne déballe donc
    // que si la réponse porte effectivement cette forme d'enveloppe.
    if (
      donnees !== null &&
      typeof donnees === 'object' &&
      'donnees' in donnees &&
      'succes' in donnees
    ) {
      return (donnees as ReponseApi<T>).donnees as T;
    }

    return donnees as T;
  }

  return {
    obtenir: <T>(chemin: string, parametres?: OptionsRequete['parametres']) =>
      executerRequete<T>(chemin, { method: 'GET', parametres }),

    creer: <T>(chemin: string, corps: unknown) =>
      executerRequete<T>(chemin, { method: 'POST', corps }),

    modifier: <T>(chemin: string, corps: unknown) =>
      executerRequete<T>(chemin, { method: 'PATCH', corps }),

    remplacer: <T>(chemin: string, corps: unknown) =>
      executerRequete<T>(chemin, { method: 'PUT', corps }),

    supprimer: <T>(chemin: string) =>
      executerRequete<T>(chemin, { method: 'DELETE' }),

    // Certains endpoints DELETE du backend exigent un corps JSON
    // (ex. motif d'annulation) — FastAPI renvoie 422 "Field required"
    // sur un DELETE sans corps si le schéma Pydantic l'attend.
    supprimerAvecCorps: <T>(chemin: string, corps: unknown) =>
      executerRequete<T>(chemin, { method: 'DELETE', corps }),
  };
}

export type ClientApi = ReturnType<typeof creerClientApi>;
