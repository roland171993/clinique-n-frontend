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
  return utilisateur.roles.some((role) => {
    const permissions = PERMISSIONS_PAR_ROLE[role];
    if (!permissions) return false;
    return permissions.includes('tout') || permissions.includes(permission);
  });
}

/**
 * Vérifier si un utilisateur a l'un des rôles requis
 */
export function aLeRole(
  utilisateur: UtilisateurAuthentifie,
  rolesRequis: RoleUtilisateur[],
): boolean {
  return utilisateur.roles.some((role) => rolesRequis.includes(role));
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
    '/admin': ['admin', 'super-admin'],
    '/medecin': ['doctor', 'admin', 'super-admin'],
    '/clinique': ['receptionist', 'admin', 'super-admin'],
    '/mon-compte': ['patient', 'admin', 'super-admin'],
    '/tableau-de-bord': ['admin', 'super-admin', 'doctor', 'receptionist', 'patient'],
  };

  for (const prefixe of prefixes) {
    if (chemin.startsWith(prefixe)) {
      const rolesAutorises = routesProtegees[prefixe];
      return rolesAutorises ? rolesAutorises.includes(roleUtilisateur) : false;
    }
  }
  return true; // Route publique
}
