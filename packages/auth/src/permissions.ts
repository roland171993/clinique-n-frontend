// ============================================================
// Gestion des permissions RBAC
// ============================================================

import type { RoleUtilisateur, UtilisateurAuthentifie } from '@clinique-n/types';
import { PERMISSIONS_PAR_ROLE } from '@clinique-n/types';

/**
 * Vérifier si un utilisateur possède une permission spécifique
 */
export function aLaPermission(
  utilisateur: UtilisateurAuthentifie,
  permission: string,
): boolean {
  const permissions = PERMISSIONS_PAR_ROLE[utilisateur.role];
  if (!permissions) return false;
  return permissions.includes('tout') || permissions.includes(permission);
}

/**
 * Vérifier si un utilisateur a l'un des rôles requis
 */
export function aLeRole(
  utilisateur: UtilisateurAuthentifie,
  rolesRequis: RoleUtilisateur[],
): boolean {
  return rolesRequis.includes(utilisateur.role);
}

/**
 * Vérifier si une route est accessible par un rôle donné
 */
export function peutAccederRoute(
  roleUtilisateur: RoleUtilisateur,
  chemin: string,
): boolean {
  const prefixes = ['/admin', '/medecin', '/clinique', '/mon-compte', '/tableau-de-bord'];
  const routesProtegees: Record<string, RoleUtilisateur[]> = {
    '/admin': ['admin'],
    '/medecin': ['medecin', 'admin'],
    '/clinique': ['clinique', 'admin'],
    '/mon-compte': ['patient', 'admin'],
    '/tableau-de-bord': ['admin', 'medecin', 'clinique', 'patient'],
  };

  for (const prefixe of prefixes) {
    if (chemin.startsWith(prefixe)) {
      const rolesAutorises = routesProtegees[prefixe];
      return rolesAutorises ? rolesAutorises.includes(roleUtilisateur) : false;
    }
  }
  return true; // Route publique
}
