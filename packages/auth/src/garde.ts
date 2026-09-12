// ============================================================
// Garde de navigation pour protéger les routes
// ============================================================

import type { RoleUtilisateur } from '@clinique-n/types';
import { ROUTE_CONNEXION, ROUTE_ACCES_REFUSE } from './constantes';

/** Résultat de la vérification d'accès */
export interface ResultatGarde {
  autorise: boolean;
  raisonRefus?: string;
  redirectionVers?: string;
}

/** Configuration du garde */
interface ConfigurationGarde {
  rolesRequis?: RoleUtilisateur[];
  redirectionSiNonConnecte?: string;
  redirectionSiAccesRefuse?: string;
}

/**
 * Créer un garde de navigation pour protéger une route
 */
export function creerGarde(config: ConfigurationGarde = {}) {
  return {
    /**
     * Vérifier si l'accès à la route est autorisé
     */
    verifierAcces(utilisateur: { roles: RoleUtilisateur[] } | null): ResultatGarde {
      // Cas 1 : Utilisateur non connecté
      if (!utilisateur) {
        return {
          autorise: false,
          raisonRefus: 'Vous devez être connecté pour accéder à cette page.',
          redirectionVers: config.redirectionSiNonConnecte ?? ROUTE_CONNEXION,
        };
      }

      // Cas 2 : Rôle insuffisant (aucun des rôles de l'utilisateur n'est autorisé)
      if (config.rolesRequis && !utilisateur.roles.some((r) => config.rolesRequis!.includes(r))) {
        return {
          autorise: false,
          raisonRefus: `Accès refusé. Rôles autorisés : ${config.rolesRequis.join(', ')}.`,
          redirectionVers: config.redirectionSiAccesRefuse ?? ROUTE_ACCES_REFUSE,
        };
      }

      return { autorise: true };
    },
  };
}
