// ============================================================
// Hook personnalisé — Profil patient connecté (TanStack Query)
// ============================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServiceAuthentification, ClientApiError } from '@clinique-n/client-api';
import { creerClientApiPatient } from '@/lib/api';
import type { ProfilUtilisateur } from '@clinique-n/types';

export const CLE_CACHE_PROFIL = ['mon-profil'] as const;

/** Hook — Mon profil (patient connecté) */
export function useMonProfil() {
  const serviceAuth = creerServiceAuthentification(creerClientApiPatient());

  return useQuery({
    queryKey: CLE_CACHE_PROFIL,
    queryFn: () => serviceAuth.obtenirMonProfil(),
    staleTime: 1000 * 60 * 5,
  });
}

/** Hook — Modifier mon profil (nom, téléphone) */
export function useModifierProfil() {
  const clientCache = useQueryClient();
  const serviceAuth = creerServiceAuthentification(creerClientApiPatient());

  return useMutation({
    mutationFn: (donnees: Partial<Pick<ProfilUtilisateur, 'nom' | 'telephone'>>) =>
      serviceAuth.modifierMonProfil(donnees),
    onSuccess: (donnees) => {
      clientCache.setQueryData(CLE_CACHE_PROFIL, donnees);
    },
  });
}

/** Hook — Changer mon mot de passe */
export function useChangerMotDePasse() {
  const serviceAuth = creerServiceAuthentification(creerClientApiPatient());

  return useMutation({
    mutationFn: (donnees: { mot_de_passe_actuel: string; nouveau_mot_de_passe: string }) =>
      serviceAuth.changerMotDePasse(donnees),
  });
}

export { ClientApiError };
