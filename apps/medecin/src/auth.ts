// ============================================================
// Configuration next-auth v5 — Application Médecin
// Rôles autorisés : medecin, clinique
// ============================================================

import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import Google from 'next-auth/providers/google';
import { creerClientApi, creerServiceAuthentification } from '@clinique-n/client-api';
import type { RoleUtilisateur } from '@clinique-n/types';

declare module 'next-auth' {
  interface Session {
    utilisateur: {
      id: number;
      email: string;
      nom: string;
      prenom: string;
      role: RoleUtilisateur;
      jetonAcces: string;
      jetonRafraichissement: string;
    };
    erreur?: 'JetonExpire';
  }
  interface User {
    id: string;
    email: string;
    nom: string;
    prenom: string;
    role: RoleUtilisateur;
    jetonAcces: string;
    jetonRafraichissement: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    role: RoleUtilisateur;
    jetonAcces: string;
    jetonRafraichissement: string;
    expireA: number;
  }
}

const ROLES_AUTORISES: RoleUtilisateur[] = ['medecin', 'clinique'];

const clientApiAuth = creerClientApi({
  urlBase: process.env.NEXT_PUBLIC_URL_API ?? 'http://localhost:8000/api',
  versionApi: process.env.NEXT_PUBLIC_VERSION_API ?? 'v1',
});
const serviceAuth = creerServiceAuthentification(clientApiAuth);

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET!,
  trustHost: true,
  session: { strategy: 'jwt', maxAge: 7 * 24 * 60 * 60 },
  pages: { signIn: '/connexion', error: '/connexion' },

  providers: [
    Credentials({
      name: 'Identifiants Médecin',
      credentials: {
        email: { label: 'Email', type: 'email' },
        motDePasse: { label: 'Mot de passe', type: 'password' },
        code2fa: { label: 'Code 2FA', type: 'text' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.motDePasse) return null;
        try {
          const reponse = await serviceAuth.connecter({
            email: credentials.email as string,
            mot_de_passe: credentials.motDePasse as string,
            code_2fa: credentials.code2fa as string | undefined,
          });

          // Extraire nom et prénom du champ "nom" complet
          const nomComplet = reponse.user.nom.split(' ');
          const prenom = nomComplet[0] || '';
          const nom = nomComplet.slice(1).join(' ') || nomComplet[0] || '';

          // Déterminer le rôle
          let role: RoleUtilisateur = 'patient';
          if (reponse.user.roles && reponse.user.roles.length > 0) {
            role = reponse.user.roles[0] as RoleUtilisateur;
          } else if (reponse.user.courriel.includes('medecin')) {
            role = 'medecin';
          }

          if (!ROLES_AUTORISES.includes(role)) {
            throw new Error('ACCES_RESERVE_MEDECINS');
          }

          return {
            id: String(reponse.user.id),
            email: reponse.user.courriel,
            nom,
            prenom,
            role,
            jetonAcces: reponse.access_token,
            jetonRafraichissement: reponse.refresh_token,
          };
        } catch { return null; }
      },
    }),
    Google({ clientId: process.env.AUTH_GOOGLE_ID, clientSecret: process.env.AUTH_GOOGLE_SECRET }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.jetonAcces = user.jetonAcces;
        token.jetonRafraichissement = user.jetonRafraichissement;
        token.expireA = Date.now() + 30 * 60 * 1000;
      }
      if (Date.now() < token.expireA - 5 * 60 * 1000) return token;
      try {
        const nouveauxJetons = await serviceAuth.rafraichirJeton(token.jetonRafraichissement);
        return { ...token, jetonAcces: nouveauxJetons.jeton_acces, jetonRafraichissement: nouveauxJetons.jeton_rafraichissement, expireA: Date.now() + 30 * 60 * 1000 };
      } catch { return { ...token, erreur: 'JetonExpire' as const }; }
    },
    async session({ session, token }) {
      session.utilisateur = {
        id: Number(token.sub), email: token.email ?? '',
        nom: (token.name ?? '').split(' ')[0] ?? '',
        prenom: (token.name ?? '').split(' ')[1] ?? '',
        role: token.role, jetonAcces: token.jetonAcces,
        jetonRafraichissement: token.jetonRafraichissement,
      };
      return session;
    },
    async authorized({ auth: session }) {
      return ROLES_AUTORISES.includes(session?.utilisateur?.role as RoleUtilisateur);
    },
  },
});
