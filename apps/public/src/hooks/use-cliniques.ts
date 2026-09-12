// ============================================================
// Hook personnalisé — Recherche de cliniques (TanStack Query)
// ============================================================

'use client';

import { useQuery } from '@tanstack/react-query';
import { creerServiceCliniques } from '@clinique-n/client-api';
import type { ParametresListeCliniques } from '@clinique-n/client-api';
import { creerClientApiPatient } from '@/lib/api';

/** Hook pour lister/rechercher des cliniques (GET /cliniques) */
export function useListeCliniques(parametres: ParametresListeCliniques) {
  const serviceCliniques = creerServiceCliniques(creerClientApiPatient());

  return useQuery({
    queryKey: ['cliniques', 'liste', parametres],
    queryFn: () => serviceCliniques.listerCliniques(parametres),
    staleTime: 1000 * 60 * 10,
  });
}

/** Hook pour le profil public d'une clinique (par identifiant_url / slug) */
export function useClinique(identifiantUrl: string) {
  const serviceCliniques = creerServiceCliniques(creerClientApiPatient());

  return useQuery({
    queryKey: ['cliniques', 'profil', identifiantUrl],
    queryFn: () => serviceCliniques.obtenirClinique(identifiantUrl),
    staleTime: 1000 * 60 * 15,
    enabled: identifiantUrl.length > 0,
  });
}
