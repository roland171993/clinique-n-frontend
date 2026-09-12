// ============================================================
// Middleware Next.js — Frontend Public
// Protège /mon-compte, autorise routes publiques
// ============================================================

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const ROUTES_PROTEGEES = ['/mon-compte'];
const ROUTES_CONNEXION = ['/connexion', '/inscription'];

export function middleware(requete: NextRequest) {
  const { pathname } = requete.nextUrl;

  if (pathname.startsWith('/_next') || pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  // NextAuth v5 (Auth.js) utilise le préfixe de cookie "authjs" par défaut,
  // et non plus "next-auth" (v4). On vérifie les deux pour être robuste.
  const jetonSession = requete.cookies.get('authjs.session-token')?.value
    ?? requete.cookies.get('__Secure-authjs.session-token')?.value
    ?? requete.cookies.get('next-auth.session-token')?.value
    ?? requete.cookies.get('__Secure-next-auth.session-token')?.value;

  if (ROUTES_PROTEGEES.some((r) => pathname.startsWith(r)) && !jetonSession) {
    const url = new URL('/connexion', requete.url);
    url.searchParams.set('rappel', pathname);
    return NextResponse.redirect(url);
  }

  if (ROUTES_CONNEXION.some((r) => pathname.startsWith(r)) && jetonSession) {
    return NextResponse.redirect(new URL('/mon-compte', requete.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|images/).*)'],
};
