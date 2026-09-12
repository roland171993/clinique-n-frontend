// ============================================================
// Hook personnalisé — Agenda du médecin connecté
// ============================================================

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { creerServiceRendezVous } from '@clinique-n/client-api';
import { creerClientApiClient } from '@/lib/api';

/** Clés de cache TanStack Query pour l'agenda */
export const CLES_CACHE_AGENDA = {
  tous: ['agenda'] as const,
  parDate: (date: string) => [...CLES_CACHE_AGENDA.tous, 'date', date] as const,
};

/** Hook — Obtenir les rendez-vous du médecin pour une date donnée */
export function useAgendaDuJour(date: string) {
  const serviceRendezVous = creerServiceRendezVous(creerClientApiClient());

  return useQuery({
    queryKey: CLES_CACHE_AGENDA.parDate(date),
    queryFn: () =>
      serviceRendezVous.listerRendezVousMedecin({
        date_debut: date,
        date_fin: date,
        per_page: 50,
      }),
    staleTime: 1000 * 60 * 2, // Rafraîchir toutes les 2 minutes
  });
}

/** Hook — Confirmer un rendez-vous */
export function useConfirmerRendezVous() {
  const clientCache = useQueryClient();
  const serviceRendezVous = creerServiceRendezVous(creerClientApiClient());

  return useMutation({
    mutationFn: (identifiant: number) => serviceRendezVous.confirmerRendezVous(identifiant),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_AGENDA.tous });
    },
  });
}

/** Hook — Terminer une consultation */
export function useTerminerRendezVous() {
  const clientCache = useQueryClient();
  const serviceRendezVous = creerServiceRendezVous(creerClientApiClient());

  return useMutation({
    mutationFn: (identifiant: number) => serviceRendezVous.terminerRendezVous(identifiant),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_AGENDA.tous });
    },
  });
}

/** Hook — Marquer un patient absent (no-show) */
export function useMarquerAbsent() {
  const clientCache = useQueryClient();
  const serviceRendezVous = creerServiceRendezVous(creerClientApiClient());

  return useMutation({
    mutationFn: (identifiant: number) => serviceRendezVous.marquerAbsent(identifiant),
    onSuccess: () => {
      void clientCache.invalidateQueries({ queryKey: CLES_CACHE_AGENDA.tous });
    },
  });
}
