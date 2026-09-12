import type { ClientApi } from '../client';
import type { DonneesConnexion, JetonsAuthentification, ProfilUtilisateur } from '@clinique-n/types';

/** Réponse de l'API backend Python lors du rafraîchissement de jeton */
interface ReponseRafraichissement {
  access_token: string;
  refresh_token: string;
  type_jeton: string;
}

interface DonneesInscription {
  email: string; mot_de_passe: string; nom: string; prenom: string; telephone?: string;
}

/** Réponse de l'API backend Python lors de la connexion */
interface ReponseConnexion {
  access_token: string;
  refresh_token: string;
  type_jeton: string;
  user: {
    id: number;
    nom: string;
    courriel: string;
    nom_utilisateur: string | null;
    telephone: string | null;
    est_actif: boolean;
    courriel_verifie_le: string | null;
    totp_actif: boolean;
    roles: string[];
    created_at: string;
  };
}

export function creerServiceAuthentification(client: ClientApi) {
  return {
    connecter: (donnees: DonneesConnexion) => client.creer<ReponseConnexion>('/auth/connexion', {
      courriel: donnees.email,
      mot_de_passe: donnees.mot_de_passe,
      code_2fa: donnees.code_2fa,
    }),
    inscrire: (donnees: DonneesInscription) => client.creer<ReponseConnexion>('/auth/inscription', donnees),
    deconnecter: () => client.creer<void>('/auth/deconnexion', {}),
    rafraichirJeton: (jeton: string) => client.creer<ReponseRafraichissement>('/auth/jeton/rafraichir', { refresh_token: jeton }),
    obtenirMonProfil: () => client.obtenir<ProfilUtilisateur>('/auth/moi'),
    modifierMonProfil: (donnees: Partial<ProfilUtilisateur>) => client.modifier<ProfilUtilisateur>('/auth/moi', donnees),
    changerMotDePasse: (donnees: { mot_de_passe_actuel: string; nouveau_mot_de_passe: string }) =>
      client.creer<{ message: string }>('/auth/mot-de-passe/changer', donnees),
    // Backend réel : POST /auth/mot-de-passe-oublie et POST /auth/reinitialiser-mot-de-passe
    // (pas /auth/mot-de-passe/reinitialiser ni /auth/mot-de-passe/confirmer).
    demanderReinitialisation: (email: string) => client.creer<{ message: string }>('/auth/mot-de-passe-oublie', { courriel: email }),
    confirmerReinitialisation: (token: string, idUtilisateur: number, mdp: string) =>
      client.creer<{ message: string }>('/auth/reinitialiser-mot-de-passe', {
        jeton: token, id_utilisateur: idUtilisateur, new_password: mdp,
      }),
    verifierCode2FA: (code: string) => client.creer<JetonsAuthentification>('/auth/2fa/verifier', { code }),
    activer2FA: () => client.creer<{ qr_code: string; secret: string }>('/auth/2fa/activer', {}),
    desactiver2FA: (code: string) => client.creer<void>('/auth/2fa/desactiver', { code }),
    connexionGoogle: (codeOAuth: string) => client.creer<ReponseConnexion>('/auth/oauth/google', { code: codeOAuth }),
  };
}
