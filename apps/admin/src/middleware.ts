// ============================================================
// Middleware Next.js — Protection des routes Admin
// Vérifie l'authentification et les autorisations RBAC
// ============================================================

import { NextResponse } from 'next/server';
import { auth } from './auth';

/** Routes accessibles sans authentification */
const ROUTES_PUBLIQUES = ['/connexion', '/mot-de-passe-oublie', '/reinitialiser-mot-de-passe'];

/** Préfixe de l'API Next.js (ne pas intercepter) */
const PREFIXE_API = '/api';

// Utilise le wrapper `auth()` de next-auth v5 : contrairement à une simple
// vérification de la présence d'un cookie, ceci déchiffre et valide
// réellement le jeton de session (signature + secret de CETTE app), ce qui
// empêche par exemple qu'un cookie de session émis par une autre app (même
// nom de cookie "authjs.session-token" sur localhost, secrets différents)
// ne soit accepté à tort.
export default auth((requete) => {
  const { pathname } = requete.nextUrl;

  // Ignorer les routes API et les fichiers statiques
  if (pathname.startsWith(PREFIXE_API) || pathname.startsWith('/_next')) {
    return NextResponse.next();
  }

  // Vérifier si la route est publique
  const estRoutePublique = ROUTES_PUBLIQUES.some((route) => pathname.startsWith(route));

  // Session valide (déchiffrée avec succès) ?
  const estConnecte = !!requete.auth;

  // Rediriger vers /connexion si non authentifié sur route protégée
  if (!estRoutePublique && !estConnecte) {
    const urlConnexion = new URL('/connexion', requete.url);
    urlConnexion.searchParams.set('rappel', pathname);
    return NextResponse.redirect(urlConnexion);
  }

  // Rediriger vers /tableau-de-bord si déjà connecté sur route publique
  if (estRoutePublique && estConnecte) {
    return NextResponse.redirect(new URL('/tableau-de-bord', requete.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|images/).*)'],
};
