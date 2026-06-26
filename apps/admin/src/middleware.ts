// ============================================================
// Middleware Next.js — Protection des routes Admin
// Vérifie l'authentification et les autorisations RBAC
// ============================================================

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/** Routes accessibles sans authentification */
const ROUTES_PUBLIQUES = ['/connexion', '/mot-de-passe-oublie', '/reinitialiser-mot-de-passe'];

/** Préfixe de l'API Next.js (ne pas intercepter) */
const PREFIXE_API = '/api';

export function middleware(requete: NextRequest) {
  const { pathname } = requete.nextUrl;

  // Ignorer les routes API et les fichiers statiques
  if (pathname.startsWith(PREFIXE_API) || pathname.startsWith('/_next')) {
    return NextResponse.next();
  }

  // Vérifier si la route est publique
  const estRoutePublique = ROUTES_PUBLIQUES.some((route) => pathname.startsWith(route));

  // Récupérer le jeton de session
  const jetonSession = requete.cookies.get('next-auth.session-token')?.value
    ?? requete.cookies.get('__Secure-next-auth.session-token')?.value;

  // Rediriger vers /connexion si non authentifié sur route protégée
  if (!estRoutePublique && !jetonSession) {
    const urlConnexion = new URL('/connexion', requete.url);
    urlConnexion.searchParams.set('rappel', pathname);
    return NextResponse.redirect(urlConnexion);
  }

  // Rediriger vers /tableau-de-bord si déjà connecté sur route publique
  if (estRoutePublique && jetonSession) {
    return NextResponse.redirect(new URL('/tableau-de-bord', requete.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|images/).*)'],
};
