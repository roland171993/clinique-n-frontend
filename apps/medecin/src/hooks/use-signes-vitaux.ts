// ============================================================
// Hook — Signes vitaux des patients du médecin connecté
// ============================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServiceConsultations } from '@clinique-n/client-api';
import { creerClientApiClient } from '@/lib/api';
import type { ParametresPagination } from '@clinique-n/types';

export const CLES_CACHE_SIGNES_VITAUX = {
  tous: ['signes-vitaux'] as const,
  parPatient: (idPatient: number, p: ParametresPagination) =>
    [...CLES_CACHE_SIGNES_VITAUX.tous, idPatient, p] as const,
};

/** Hook — Lister les signes vitaux d'un patient (GET /admin/signes-vitaux?id_patient=X) */
export function useSignesVitauxPatient(idPatient: number | null, pagination: ParametresPagination) {
  const service = creerServiceConsultations(creerClientApiClient());
  return useQuery({
    queryKey: CLES_CACHE_SIGNES_VITAUX.parPatient(idPatient ?? 0, pagination),
    queryFn: () => service.obtenirSignesVitaux(idPatient as number, pagination),
    enabled: idPatient !== null,
    staleTime: 1000 * 60 * 2,
  });
}

/** Hook — Enregistrer de nouveaux signes vitaux pour un patient (POST /signes-vitaux) */
export function useEnregistrerSignesVitaux() {
  const clientCache = useQueryClient();
  const service = creerServiceConsultations(creerClientApiClient());

  return useMutation({
    mutationFn: service.enregistrerSignesVitaux,
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_SIGNES_VITAUX.tous });
    },
  });
}
