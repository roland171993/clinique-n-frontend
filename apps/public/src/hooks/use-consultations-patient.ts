// ============================================================
// Hook personnalisé — Consultations & ordonnances du patient (TanStack Query)
// ============================================================

'use client';

import { useQuery } from '@tanstack/react-query';
import { creerServiceConsultations } from '@clinique-n/client-api';
import { creerClientApiPatient } from '@/lib/api';

export const CLES_CACHE_CONSULTATIONS_PATIENT = {
  liste: (filtres: object) => ['consultations-patient', filtres] as const,
  ordonnances: ['ordonnances-patient'] as const,
};

/** Hook — Mes consultations (patient connecté) */
export function useMesConsultations(parametres: { page?: number; per_page?: number }) {
  const serviceConsultations = creerServiceConsultations(creerClientApiPatient());

  return useQuery({
    queryKey: CLES_CACHE_CONSULTATIONS_PATIENT.liste(parametres),
    queryFn: () => serviceConsultations.obtenirMesConsultationsPatient({
      page: parametres.page ?? 1,
      taille_page: parametres.per_page ?? 10,
    }),
    staleTime: 1000 * 60 * 3,
  });
}

/** Hook — Mes ordonnances (patient connecté) */
export function useMesOrdonnances() {
  const serviceConsultations = creerServiceConsultations(creerClientApiPatient());

  return useQuery({
    queryKey: CLES_CACHE_CONSULTATIONS_PATIENT.ordonnances,
    queryFn: () => serviceConsultations.obtenirMesOrdonnancesPatient(),
    staleTime: 1000 * 60 * 3,
  });
}
