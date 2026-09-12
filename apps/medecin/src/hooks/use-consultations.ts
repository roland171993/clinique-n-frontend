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
  rapport: (id: number) => [...CLES_CACHE_CONSULTATIONS.tous, 'rapport', id] as const,
};

/** Hook — Lister les consultations du médecin connecté (GET /medecin/consultations) */
export function useConsultationsMedecin(pagination: ParametresPagination) {
  const service = creerServiceConsultations(creerClientApiClient());
  return useQuery({
    queryKey: CLES_CACHE_CONSULTATIONS.liste(pagination),
    queryFn: () => service.obtenirMesConsultations(pagination),
    staleTime: 1000 * 60 * 5,
  });
}

/**
 * Hook — Créer un dossier de consultation.
 * Le backend sépare l'Encounter (motif_principal) du rapport médical
 * (symptomes/diagnostic/traitement) : ce hook enchaîne les deux appels
 * (POST /consultations puis POST /consultations/{id}/rapport-medical).
 */
export function useCréerConsultation() {
  const clientCache = useQueryClient();
  const service = creerServiceConsultations(creerClientApiClient());

  return useMutation({
    mutationFn: async (donnees: {
      id_patient: number;
      id_rendez_vous?: number | undefined;
      motif_principal: string;
      symptomes: string;
      diagnostic: string;
      traitement: string;
      notes_complementaires?: string | undefined;
    }) => {
      const consultation = await service.creerConsultation({
        id_patient: donnees.id_patient,
        motif_principal: donnees.motif_principal,
        ...(donnees.id_rendez_vous !== undefined ? { id_rendez_vous: donnees.id_rendez_vous } : {}),
      });
      await service.enregistrerRapportMedical(consultation.id, {
        symptomes: donnees.symptomes,
        diagnostic: donnees.diagnostic,
        traitement: donnees.traitement,
        ...(donnees.notes_complementaires !== undefined
          ? { notes_complementaires: donnees.notes_complementaires }
          : {}),
      });
      return consultation;
    },
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_CONSULTATIONS.tous });
    },
  });
}
