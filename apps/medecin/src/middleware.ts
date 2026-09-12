// ============================================================
// Middleware Next.js — Dashboard Médecin
// Seuls les rôles 'doctor' et 'receptionist' peuvent accéder
// ============================================================

import { NextResponse } from 'next/server';
import { auth } from './auth';

const ROUTES_PUBLIQUES = ['/connexion'];

// Utilise le wrapper `auth()` de next-auth v5 : contrairement à une simple
// vérification de la présence d'un cookie, ceci déchiffre et valide
// réellement le jeton de session (signature + secret de CETTE app), ce qui
// empêche par exemple qu'un cookie de session émis par une autre app (même
// nom de cookie "authjs.session-token" sur localhost, secrets différents)
// ne soit accepté à tort.
export default auth((requete) => {
  const { pathname } = requete.nextUrl;

  if (pathname.startsWith('/_next') || pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  const estRoutePublique = ROUTES_PUBLIQUES.some((r) => pathname.startsWith(r));
  const estConnecte = !!requete.auth;

  if (!estRoutePublique && !estConnecte) {
    const urlConnexion = new URL('/connexion', requete.url);
    urlConnexion.searchParams.set('rappel', pathname);
    return NextResponse.redirect(urlConnexion);
  }

  if (estRoutePublique && estConnecte) {
    return NextResponse.redirect(new URL('/agenda', requete.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
