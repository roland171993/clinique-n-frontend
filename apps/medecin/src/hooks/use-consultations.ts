// ============================================================
// Hook — Gestion des consultations médicales (médecin)
// ============================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServiceConsultations } from '@clinique-n/client-api';
import { creerClientApiClient } from '@/lib/api';
import type { ParametresPagination } from '@clinique-n/types';

export const CLES_CACHE_CONSULTATIONS = {
  tous: ['consultations'] as const,
  liste: (filtres: object) => [...CLES_CACHE_CONSULTATIONS.tous, filtres] as const,
  detail: (id: number) => [...CLES_CACHE_CONSULTATIONS.tous, 'detail', id] as const,
};

/** Hook — Lister les consultations du médecin */
export function useConsultationsMedecin(pagination: ParametresPagination) {
  const service = creerServiceConsultations(creerClientApiClient());
  return useQuery({
    queryKey: CLES_CACHE_CONSULTATIONS.liste(pagination),
    queryFn: () => service.obtenirMesConsultations(pagination),
    staleTime: 1000 * 60 * 5,
  });
}

/** Hook — Créer un dossier de consultation */
export function useCréerConsultation() {
  const clientCache = useQueryClient();
  const service = creerServiceConsultations(creerClientApiClient());

  return useMutation({
    mutationFn: (donnees: {
      rendez_vous_id: number;
      motif: string;
      symptomes: string;
      diagnostic: string;
      plan_traitement: string;
      notes_suivi?: string;
    }) => service.creerConsultation(donnees),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_CONSULTATIONS.tous });
    },
  });
}
