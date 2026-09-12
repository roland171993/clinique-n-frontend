'use client';
// Hooks TanStack Query — Profil du médecin connecté (GET/PUT /medecins/moi)
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServiceMedecins } from '@clinique-n/client-api';
import { creerClientApiClient } from '@/lib/api';
import type { MiseAJourProfilMedecin } from '@clinique-n/types';

export const CLE_CACHE_PROFIL_MEDECIN = ['medecin', 'profil'] as const;

export function useProfilMedecin() {
  const service = creerServiceMedecins(creerClientApiClient());

  return useQuery({
    queryKey: CLE_CACHE_PROFIL_MEDECIN,
    queryFn: () => service.obtenirMonProfil(),
    staleTime: 1000 * 60 * 15,
  });
}

export function useMettreAJourProfilMedecin() {
  const clientCache = useQueryClient();
  const service = creerServiceMedecins(creerClientApiClient());

  return useMutation({
    mutationFn: (donnees: MiseAJourProfilMedecin) => service.mettreAJourMonProfil(donnees),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLE_CACHE_PROFIL_MEDECIN });
    },
  });
}
