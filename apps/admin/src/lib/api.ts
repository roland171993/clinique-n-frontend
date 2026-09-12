// ============================================================
// Instance du client API pour l'app Admin
// ============================================================

import { getSession } from 'next-auth/react';
import { creerClientApi } from '@clinique-n/client-api';

/** Instance partagée du client API — côté serveur */
export const clientApi = creerClientApi({
  urlBase: process.env.NEXT_PUBLIC_URL_API ?? 'http://localhost:8000/api',
  versionApi: process.env.NEXT_PUBLIC_VERSION_API ?? 'v1',
  onErreurReseau: (erreur) => {
    console.error('[API] Erreur réseau:', erreur.message);
  },
});

/** Instance côté client avec gestion du jeton */
export function creerClientApiClient() {
  return creerClientApi({
    urlBase: process.env.NEXT_PUBLIC_URL_API ?? 'http://localhost:8000/api',
    versionApi: process.env.NEXT_PUBLIC_VERSION_API ?? 'v1',
    obtenirJetonAcces: async () => {
      const session = await getSession();
      return session?.utilisateur?.jetonAcces ?? null;
    },
    onJetonExpire: () => {
      window.location.href = '/connexion';
    },
  });
}
