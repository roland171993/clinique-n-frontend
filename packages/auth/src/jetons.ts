// ============================================================
// Utilitaires de gestion des jetons JWT (côté client)
// ============================================================

/**
 * Structure du payload d'un jeton JWT
 * ⚠️ Reflète `JWTHandler.create_access_token` (backend Python) : le
 * payload contient `roles` (tableau), pas un `role` singulier.
 */
interface PayloadJeton {
  sub: string;      // Identifiant utilisateur
  email: string;
  roles: string[];
  exp: number;      // Timestamp d'expiration Unix
  iat: number;      // Timestamp d'émission Unix
}

/**
 * Décoder un jeton JWT sans vérification cryptographique
 * ⚠️ La vérification se fait UNIQUEMENT côté serveur (Python API)
 */
export function decoderJeton(jeton: string): PayloadJeton | null {
  try {
    const partiePayload = jeton.split('.')[1];
    if (!partiePayload) return null;
    const donneesBrutes = atob(partiePayload.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(donneesBrutes) as PayloadJeton;
  } catch {
    return null;
  }
}

/**
 * Vérifier si un jeton JWT est expiré
 */
export function estJetonExpire(jeton: string): boolean {
  const payload = decoderJeton(jeton);
  if (!payload) return true;
  return Math.floor(Date.now() / 1000) >= payload.exp;
}

/**
 * Obtenir le temps restant avant expiration du jeton (en secondes)
 */
export function tempsAvantExpiration(jeton: string): number {
  const payload = decoderJeton(jeton);
  if (!payload) return 0;
  return Math.max(0, payload.exp - Math.floor(Date.now() / 1000));
}

/**
 * Extraire les rôles de l'utilisateur depuis un jeton JWT
 * (un utilisateur peut avoir plusieurs rôles)
 */
export function extraireRolesJeton(jeton: string): string[] {
  const payload = decoderJeton(jeton);
  return payload?.roles ?? [];
}
