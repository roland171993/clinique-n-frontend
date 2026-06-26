// ============================================================
// Configuration next-auth v5 — Application Admin
// JWT stocké en cookie httpOnly, RBAC vérifié côté serveur
// ============================================================

import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import Google from 'next-auth/providers/google';
import { creerClientApi, creerServiceAuthentification } from '@clinique-n/client-api';
import type { RoleUtilisateur } from '@clinique-n/types';

/** Extension du type Session next-auth */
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

/** Créer le client API pour l'authentification */
const clientApiAuth = creerClientApi({
  urlBase: process.env.NEXT_PUBLIC_URL_API ?? 'http://localhost:8000/api',
  versionApi: process.env.NEXT_PUBLIC_VERSION_API ?? 'v1',
});

const serviceAuth = creerServiceAuthentification(clientApiAuth);

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET,
  session: { strategy: 'jwt', maxAge: 7 * 24 * 60 * 60 },

  pages: {
    signIn: '/connexion',
    error: '/connexion',
  },

  providers: [
    /** Connexion par email/mot de passe */
    Credentials({
      name: 'Identifiants',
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

          // Seul le rôle admin peut accéder à cette app
          if (reponse.utilisateur.role !== 'admin') {
            throw new Error('ACCES_REFUSE_ROLE_INSUFFISANT');
          }

          return {
            id: String(reponse.utilisateur.id),
            email: reponse.utilisateur.email,
            nom: reponse.utilisateur.nom,
            prenom: reponse.utilisateur.prenom,
            role: reponse.utilisateur.role,
            jetonAcces: reponse.jetons.jeton_acces,
            jetonRafraichissement: reponse.jetons.jeton_rafraichissement,
          };
        } catch {
          return null;
        }
      },
    }),

    /** Connexion Google OAuth2 */
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],

  callbacks: {
    /** Enrichir le JWT avec les données métier */
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.jetonAcces = user.jetonAcces;
        token.jetonRafraichissement = user.jetonRafraichissement;
        token.expireA = Date.now() + 30 * 60 * 1000; // 30 minutes
      }

      // Rafraîchissement préventif 5 minutes avant expiration
      if (Date.now() < token.expireA - 5 * 60 * 1000) {
        return token;
      }

      try {
        const nouveauxJetons = await serviceAuth.rafraichirJeton(token.jetonRafraichissement);
        return {
          ...token,
          jetonAcces: nouveauxJetons.jeton_acces,
          jetonRafraichissement: nouveauxJetons.jeton_rafraichissement,
          expireA: Date.now() + 30 * 60 * 1000,
        };
      } catch {
        return { ...token, erreur: 'JetonExpire' as const };
      }
    },

    /** Exposer les données utiles dans la session client */
    async session({ session, token }) {
      session.utilisateur = {
        id: Number(token.sub),
        email: token.email ?? '',
        nom: (token.name ?? '').split(' ')[0] ?? '',
        prenom: (token.name ?? '').split(' ')[1] ?? '',
        role: token.role,
        jetonAcces: token.jetonAcces,
        jetonRafraichissement: token.jetonRafraichissement,
      };
      return session;
    },

    /** Autoriser uniquement les admins */
    async authorized({ auth: session }) {
      return session?.utilisateur?.role === 'admin';
    },
  },
});
