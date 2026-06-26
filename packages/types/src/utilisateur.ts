// ============================================================
// Types liés aux utilisateurs et à l'authentification
// ============================================================

/** Rôles disponibles dans le système RBAC */
export type RoleUtilisateur = 'admin' | 'medecin' | 'patient' | 'clinique';

/** Statut du compte utilisateur */
export type StatutCompte = 'actif' | 'suspendu' | 'en_attente';

/** Utilisateur authentifié (payload JWT décodé) */
export interface UtilisateurAuthentifie {
  id: number;
  email: string;
  nom: string;
  prenom: string;
  role: RoleUtilisateur;
  photo_profil?: string;
  est_verifie: boolean;
  a2f_active: boolean;
  statut: StatutCompte;
}

/** Données de connexion */
export interface DonneesConnexion {
  email: string;
  mot_de_passe: string;
  code_2fa?: string;
}

/** Tokens JWT retournés après connexion */
export interface JetonsAuthentification {
  jeton_acces: string;
  jeton_rafraichissement: string;
  expire_dans: number;
  type_jeton: 'Bearer';
}

/** Profil complet de l'utilisateur */
export interface ProfilUtilisateur extends UtilisateurAuthentifie {
  telephone?: string;
  date_naissance?: string;
  genre?: 'masculin' | 'feminin' | 'autre';
  adresse?: AdresseUtilisateur;
  date_creation: string;
  derniere_connexion?: string;
}

/** Adresse postale */
export interface AdresseUtilisateur {
  rue: string;
  ville: string;
  code_postal: string;
  region?: string;
  pays: string;
  est_principale: boolean;
}

/** Permissions par rôle (RBAC) */
export const PERMISSIONS_PAR_ROLE: Record<RoleUtilisateur, string[]> = {
  admin: ['tout'],
  medecin: [
    'rendez_vous:lire', 'rendez_vous:modifier',
    'consultation:creer', 'consultation:lire',
    'patient:lire', 'facturation:lire', 'commission:lire',
  ],
  patient: [
    'rendez_vous:creer', 'rendez_vous:lire', 'rendez_vous:annuler',
    'consultation:lire_propre', 'facture:lire_propre', 'portefeuille:lire',
  ],
  clinique: [
    'medecin:lire', 'rendez_vous:lire',
    'facturation:lire', 'commission:lire', 'service:gerer',
  ],
};
