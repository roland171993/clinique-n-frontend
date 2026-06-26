// ============================================================
// Hook personnalisé — Gestion des RDV patient (TanStack Query)
// ============================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServiceRendezVous } from '@clinique-n/client-api';
import { creerClientApiPatient } from '@/lib/api';
import type { CreerRendezVousDto, ParametresPagination } from '@clinique-n/types';

/** Clés de cache pour les RDV du patient */
export const CLES_CACHE_RDV_PATIENT = {
  tous: ['rdv-patient'] as const,
  liste: (filtres: object) => [...CLES_CACHE_RDV_PATIENT.tous, filtres] as const,
};

/** Hook — Mes rendez-vous (patient connecté) */
export function usesMesRendezVous(parametres: ParametresPagination & { statut?: string }) {
  const serviceRdv = creerServiceRendezVous(creerClientApiPatient());

  return useQuery({
    queryKey: CLES_CACHE_RDV_PATIENT.liste(parametres),
    queryFn: () => serviceRdv.obtenirMesRendezVous(parametres),
    staleTime: 1000 * 60 * 3,
  });
}

/** Hook — Créer un nouveau rendez-vous */
export function useCreerRendezVous() {
  const clientCache = useQueryClient();
  const serviceRdv = creerServiceRendezVous(creerClientApiPatient());

  return useMutation({
    mutationFn: (donnees: CreerRendezVousDto) => serviceRdv.creerRendezVous(donnees),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_RDV_PATIENT.tous });
    },
  });
}

/** Hook — Annuler un rendez-vous */
export function useAnnulerRendezVousPatient() {
  const clientCache = useQueryClient();
  const serviceRdv = creerServiceRendezVous(creerClientApiPatient());

  return useMutation({
    mutationFn: ({ id, motif }: { id: number; motif?: string }) =>
      serviceRdv.annulerRendezVous(id, motif),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_RDV_PATIENT.tous });
    },
  });
}
