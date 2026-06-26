import type { ClientApi } from '../client';
import type { DonneesConnexion, JetonsAuthentification, ProfilUtilisateur } from '@clinique-n/types';

interface DonneesInscription {
  email: string; mot_de_passe: string; nom: string; prenom: string; telephone?: string;
}
interface ReponseConnexion { utilisateur: ProfilUtilisateur; jetons: JetonsAuthentification; }

export function creerServiceAuthentification(client: ClientApi) {
  return {
    connecter: (donnees: DonneesConnexion) => client.creer<ReponseConnexion>('/auth/connexion', donnees),
    inscrire: (donnees: DonneesInscription) => client.creer<ReponseConnexion>('/auth/inscription', donnees),
    deconnecter: () => client.creer<void>('/auth/deconnexion', {}),
    rafraichirJeton: (jeton: string) => client.creer<JetonsAuthentification>('/auth/rafraichir', { jeton_rafraichissement: jeton }),
    obtenirMonProfil: () => client.obtenir<ProfilUtilisateur>('/auth/moi'),
    modifierMonProfil: (donnees: Partial<ProfilUtilisateur>) => client.modifier<ProfilUtilisateur>('/auth/moi', donnees),
    demanderReinitialisation: (email: string) => client.creer<void>('/auth/mot-de-passe/reinitialiser', { email }),
    confirmerReinitialisation: (token: string, mdp: string) => client.creer<void>('/auth/mot-de-passe/confirmer', { token, nouveau_mot_de_passe: mdp }),
    verifierCode2FA: (code: string) => client.creer<JetonsAuthentification>('/auth/2fa/verifier', { code }),
    activer2FA: () => client.creer<{ qr_code: string; secret: string }>('/auth/2fa/activer', {}),
    desactiver2FA: (code: string) => client.creer<void>('/auth/2fa/desactiver', { code }),
    connexionGoogle: (codeOAuth: string) => client.creer<ReponseConnexion>('/auth/oauth/google', { code: codeOAuth }),
  };
}
