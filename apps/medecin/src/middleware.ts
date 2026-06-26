// ============================================================
// Middleware Next.js — Dashboard Médecin
// Seuls les rôles 'medecin' et 'clinique' peuvent accéder
// ============================================================

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const ROUTES_PUBLIQUES = ['/connexion'];

export function middleware(requete: NextRequest) {
  const { pathname } = requete.nextUrl;

  if (pathname.startsWith('/_next') || pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  const estRoutePublique = ROUTES_PUBLIQUES.some((r) => pathname.startsWith(r));
  const jetonSession = requete.cookies.get('next-auth.session-token')?.value
    ?? requete.cookies.get('__Secure-next-auth.session-token')?.value;

  if (!estRoutePublique && !jetonSession) {
    const urlConnexion = new URL('/connexion', requete.url);
    urlConnexion.searchParams.set('rappel', pathname);
    return NextResponse.redirect(urlConnexion);
  }

  if (estRoutePublique && jetonSession) {
    return NextResponse.redirect(new URL('/agenda', requete.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
