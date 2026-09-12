// ============================================================
// Types liés aux utilisateurs et à l'authentification
// ============================================================

/**
 * Rôles disponibles dans le système RBAC.
 * ⚠️ Ces slugs doivent correspondre exactement aux valeurs vérifiées par le
 * backend (`require_role(...)` dans `app/core/auth/dependencies.py` et ses
 * usages sous `app/modules/**`), pas à une traduction française : le rôle
 * est décodé du JWT et comparé littéralement côté backend.
 */
export type RoleUtilisateur = 'admin' | 'super-admin' | 'doctor' | 'patient' | 'receptionist';

/** Statut du compte utilisateur */
export type StatutCompte = 'actif' | 'suspendu' | 'en_attente';

/**
 * Utilisateur authentifié — reflète fidèlement `UserResponse` du backend
 * Python (retourné par `POST /auth/connexion` et `GET /auth/moi`).
 * ⚠️ Le backend n'envoie pas de champ `prenom` séparé : `nom` est le nom
 * complet. Un utilisateur peut avoir plusieurs rôles (`roles`, tableau).
 */
export interface UtilisateurAuthentifie {
  id: number;
  nom: string;
  courriel: string;
  nom_utilisateur: string | null;
  telephone: string | null;
  est_actif: boolean;
  courriel_verifie_le: string | null;
  totp_actif: boolean;
  roles: RoleUtilisateur[];
  created_at: string;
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

/**
 * Profil complet de l'utilisateur — réponse de `GET/PATCH /auth/moi`.
 * À ce jour, le backend renvoie exactement `UserResponse` (identique à
 * `UtilisateurAuthentifie`) sur cet endpoint, sans champs additionnels.
 */
export type ProfilUtilisateur = UtilisateurAuthentifie;

/** Adresse postale */
export interface AdresseUtilisateur {
  rue: string;
  ville: string;
  code_postal: string;
  region?: string;
  pays: string;
  est_principale: boolean;
}

/**
 * Fiche patient telle qu'affichée par le module Patients de l'admin
 * (`GET /patients`). ⚠️ Distinct de `ProfilUtilisateur` : c'est une
 * ressource différente du backend (module Patients, pas module Auth) —
 * ne pas la confondre avec l'utilisateur authentifié.
 */
export interface FichePatient {
  id: number;
  prenom: string;
  nom: string;
  email: string;
  telephone?: string;
  statut: StatutCompte;
  date_creation: string;
}

/** Permissions par rôle (RBAC) */
export const PERMISSIONS_PAR_ROLE: Record<RoleUtilisateur, string[]> = {
  admin: ['tout'],
  'super-admin': ['tout'],
  doctor: [
    'rendez_vous:lire', 'rendez_vous:modifier',
    'consultation:creer', 'consultation:lire',
    'patient:lire', 'facturation:lire', 'commission:lire',
  ],
  patient: [
    'rendez_vous:creer', 'rendez_vous:lire', 'rendez_vous:annuler',
    'consultation:lire_propre', 'facture:lire_propre', 'portefeuille:lire',
  ],
  receptionist: [
    'medecin:lire', 'rendez_vous:lire',
    'facturation:lire', 'commission:lire', 'service:gerer',
  ],
};
