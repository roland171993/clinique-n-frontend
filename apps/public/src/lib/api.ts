// ============================================================
// Instances du client API pour l'app Public (Patient)
// ============================================================

import { getSession } from 'next-auth/react';
import { creerClientApi } from '@clinique-n/client-api';

/** Client pour les données publiques (médecins, blog, FAQ) — sans auth */
export const clientApiPublic = creerClientApi({
  urlBase: process.env.NEXT_PUBLIC_URL_API ?? 'http://localhost:8000/api',
  versionApi: process.env.NEXT_PUBLIC_VERSION_API ?? 'v1',
});

/** Client pour les données privées du patient — avec gestion JWT */
export function creerClientApiPatient() {
  return creerClientApi({
    urlBase: process.env.NEXT_PUBLIC_URL_API ?? 'http://localhost:8000/api',
    versionApi: process.env.NEXT_PUBLIC_VERSION_API ?? 'v1',
    obtenirJetonAcces: async () => {
      const session = await getSession();
      return session?.utilisateur?.jetonAcces ?? null;
    },
    onJetonExpire: () => {
      // Rediriger vers la connexion en préservant l'URL actuelle
      window.location.href = '/connexion?rappel=' + encodeURIComponent(window.location.pathname);
    },
    onErreurReseau: (erreur) => {
      console.error('[Public API] Erreur réseau:', erreur.message);
    },
  });
}
