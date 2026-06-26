'use client';
// Hook TanStack Query — Profil du médecin connecté
import { useQuery } from '@tanstack/react-query';
import { creerServiceMedecins } from '@clinique-n/client-api';
import { creerClientApiClient } from '@/lib/api';

export function useProfilMedecin() {
  const service = creerServiceMedecins(creerClientApiClient());

  return useQuery({
    queryKey: ['medecin', 'profil'],
    queryFn: () => service.obtenirMonProfil(),
    staleTime: 1000 * 60 * 15,
  });
}
