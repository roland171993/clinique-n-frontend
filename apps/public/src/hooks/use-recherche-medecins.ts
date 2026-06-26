// ============================================================
// Hook personnalisé — Recherche de médecins (TanStack Query)
// ============================================================

'use client';

import { useQuery } from '@tanstack/react-query';
import { creerServiceMedecins } from '@clinique-n/client-api';
import { creerClientApiPatient } from '@/lib/api';
import type { ParametresPagination } from '@clinique-n/types';

/** Hook pour rechercher des médecins via Meilisearch (typo-tolérant) */
export function useRechercheMedecins(
  parametres: ParametresPagination & {
    specialite?: string;
    ville?: string;
    clinique_id?: number;
  },
) {
  const serviceMedecins = creerServiceMedecins(creerClientApiPatient());

  return useQuery({
    queryKey: ['medecins', 'recherche', parametres],
    queryFn: () => serviceMedecins.rechercherMedecins(parametres),
    staleTime: 1000 * 60 * 10,
    enabled: true,
  });
}

/** Hook pour le profil public d'un médecin */
export function useMedecin(identifiant: number) {
  const serviceMedecins = creerServiceMedecins(creerClientApiPatient());

  return useQuery({
    queryKey: ['medecins', 'profil', identifiant],
    queryFn: () => serviceMedecins.obtenirMedecin(identifiant),
    staleTime: 1000 * 60 * 15,
    enabled: identifiant > 0,
  });
}
