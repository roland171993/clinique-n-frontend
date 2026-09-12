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

// Les 3 apps (admin/médecin/public) tournent sur localhost avec des ports
// différents mais partagent le même domaine "localhost" : les cookies ne
// sont pas isolés par port, donc le nom de cookie next-auth par défaut
// ("authjs.session-token") est identique pour les trois et la dernière
// connexion écrase la session des autres apps dans le navigateur. On
// préfixe chaque nom de cookie par l'app pour les isoler complètement.
const cookiesSecurises = (process.env.AUTH_URL ?? '').startsWith('https://');
const prefixeCookie = cookiesSecurises ? '__Secure-' : '';

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET!,
  trustHost: true,
  session: { strategy: 'jwt', maxAge: 7 * 24 * 60 * 60 },
  cookies: {
    sessionToken: { name: `${prefixeCookie}admin-authjs.session-token` },
    callbackUrl: { name: `${prefixeCookie}admin-authjs.callback-url` },
    csrfToken: { name: `${cookiesSecurises ? '__Host-' : ''}admin-authjs.csrf-token` },
  },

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
        if (!credentials?.email || !credentials?.motDePasse) {
          console.log('[AUTH-ADMIN-SERVER] Identifiants manquants', {
            date: new Date().toISOString(),
            hasEmail: !!credentials?.email,
            hasPassword: !!credentials?.motDePasse,
          });
          return null;
        }

        const dateDebut = new Date().toISOString();
        console.log('[AUTH-ADMIN-SERVER] Tentative authorize', {
          date: dateDebut,
          email: credentials.email,
          hasPassword: !!credentials.motDePasse,
        });

        try {
          const reponse = await serviceAuth.connecter({
            email: credentials.email as string,
            mot_de_passe: credentials.motDePasse as string,
            code_2fa: credentials.code2fa as string | undefined,
          });

          const dateFin = new Date().toISOString();
          console.log('[AUTH-ADMIN-SERVER] Réponse API reçue', {
            dateDebut,
            dateFin,
            duree: `${Date.parse(dateFin) - Date.parse(dateDebut)}ms`,
            success: true,
            utilisateur: reponse.user,
          });

          // Extraire nom et prénom du champ "nom" complet
          const nomComplet = reponse.user.nom.split(' ');
          const prenom = nomComplet[0] || '';
          const nom = nomComplet.slice(1).join(' ') || nomComplet[0] || '';

          // Déterminer le rôle (utiliser le premier rôle du tableau ou déduire du email)
          let role: RoleUtilisateur = 'patient';
          if (reponse.user.roles && reponse.user.roles.length > 0) {
            role = reponse.user.roles[0] as RoleUtilisateur;
          } else if (reponse.user.courriel.includes('admin')) {
            role = 'admin';
          } else if (reponse.user.courriel.includes('medecin')) {
            role = 'doctor';
          } else if (reponse.user.courriel.includes('clinique')) {
            role = 'receptionist';
          }

          console.log('[AUTH-ADMIN-SERVER] Mapping utilisateur', {
            date: dateFin,
            role,
            nom,
            prenom,
            email: reponse.user.courriel,
            nomComplet: reponse.user.nom,
          });

          // Seuls les rôles admin/super-admin peuvent accéder à cette app
          if (role !== 'admin' && role !== 'super-admin') {
            console.warn('[AUTH-ADMIN-SERVER] Accès refusé - rôle insuffisant', {
              date: dateFin,
              role,
              required: 'admin | super-admin',
            });
            return null; // ← Changé: retourner null au lieu de throw Error
          }

          console.log('[AUTH-ADMIN-SERVER] Authentification réussie', {
            date: dateFin,
            userId: reponse.user.id,
          });

          const userObject = {
            id: String(reponse.user.id),
            email: reponse.user.courriel,
            nom,
            prenom,
            role,
            jetonAcces: reponse.access_token,
            jetonRafraichissement: reponse.refresh_token,
          };

          console.log('[AUTH-ADMIN-SERVER] User object créé', {
            date: dateFin,
            userObject,
          });

          return userObject;
        } catch (error) {
          const dateErreur = new Date().toISOString();
          console.error('[AUTH-ADMIN-SERVER] Erreur authorize', {
            date: dateErreur,
            error: error instanceof Error ? error.message : 'Erreur inconnue',
            stack: error instanceof Error ? error.stack : undefined,
            errorType: typeof error,
            errorDetails: error,
          });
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
          jetonAcces: nouveauxJetons.access_token,
          jetonRafraichissement: nouveauxJetons.refresh_token,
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
      const role = session?.utilisateur?.role;
      return role === 'admin' || role === 'super-admin';
    },
  },
});
