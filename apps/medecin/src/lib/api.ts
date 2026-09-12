// ============================================================
// Instance du client API pour l'app Médecin
// ============================================================

import { getSession } from 'next-auth/react';
import { creerClientApi } from '@clinique-n/client-api';

/** Instance côté serveur (RSC) */
export const clientApi = creerClientApi({
  urlBase: process.env.NEXT_PUBLIC_URL_API ?? 'http://localhost:8000/api',
  versionApi: process.env.NEXT_PUBLIC_VERSION_API ?? 'v1',
});

/** Instance côté client avec gestion du jeton médecin */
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
    onErreurReseau: (erreur) => {
      console.error('[Médecin API] Erreur réseau:', erreur.message);
    },
  });
}
