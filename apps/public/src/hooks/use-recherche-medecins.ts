// ============================================================
// Hook personnalisé — Recherche de médecins (TanStack Query)
// ============================================================

'use client';

import { useQuery } from '@tanstack/react-query';
import { creerServiceMedecins } from '@clinique-n/client-api';
import type { ParametresListeMedecins } from '@clinique-n/client-api';
import { creerClientApiPatient } from '@/lib/api';

/** Hook pour rechercher des médecins (GET /medecins — filtres réels du backend) */
export function useRechercheMedecins(parametres: ParametresListeMedecins) {
  const serviceMedecins = creerServiceMedecins(creerClientApiPatient());

  return useQuery({
    queryKey: ['medecins', 'recherche', parametres],
    queryFn: () => serviceMedecins.listerMedecins(parametres),
    staleTime: 1000 * 60 * 10,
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
