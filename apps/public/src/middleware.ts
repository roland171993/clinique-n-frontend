// ============================================================
// Middleware Next.js — Frontend Public
// Protège /mon-compte, autorise routes publiques
// ============================================================

import { NextResponse } from 'next/server';
import { auth } from './auth';

const ROUTES_PROTEGEES = ['/mon-compte'];
const ROUTES_CONNEXION = ['/connexion', '/inscription'];

// Utilise le wrapper `auth()` de next-auth v5 : contrairement à une simple
// vérification de la présence d'un cookie, ceci déchiffre et valide
// réellement le jeton de session (signature + secret de CETTE app). Chaque
// app (admin/médecin/public) utilise en plus un nom de cookie qui lui est
// propre (voir auth.ts) pour ne jamais partager/écraser la session d'une
// autre app sur localhost, où les trois tournent sur le même domaine avec
// des ports différents.
export default auth((requete) => {
  const { pathname } = requete.nextUrl;

  if (pathname.startsWith('/_next') || pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  const estConnecte = !!requete.auth;

  if (ROUTES_PROTEGEES.some((r) => pathname.startsWith(r)) && !estConnecte) {
    const url = new URL('/connexion', requete.url);
    url.searchParams.set('rappel', pathname);
    return NextResponse.redirect(url);
  }

  if (ROUTES_CONNEXION.some((r) => pathname.startsWith(r)) && estConnecte) {
    return NextResponse.redirect(new URL('/mon-compte', requete.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|images/).*)'],
};
