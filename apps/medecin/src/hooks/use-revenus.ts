'use client';
// Hooks TanStack Query — Revenus du médecin connecté
// Backend réel : GET /medecin/revenus (liste paginée des commissions) et
// GET /medecin/revenus/resume (totaux agrégés). Aucun découpage par "période"
// (semaine/mois/trimestre/année) n'existe côté API.
import { useQuery } from '@tanstack/react-query';
import { creerServiceMedecins } from '@clinique-n/client-api';
import { creerClientApiClient } from '@/lib/api';
import type { ParametresPagination } from '@clinique-n/types';

export function useResumeRevenus() {
  const serviceMedecins = creerServiceMedecins(creerClientApiClient());

  return useQuery({
    queryKey: ['medecin', 'revenus', 'resume'],
    queryFn: () => serviceMedecins.obtenirResumeRevenus(),
    staleTime: 1000 * 60 * 5,
  });
}

export function useMesRevenus(pagination: ParametresPagination) {
  const serviceMedecins = creerServiceMedecins(creerClientApiClient());

  return useQuery({
    queryKey: ['medecin', 'revenus', 'liste', pagination],
    queryFn: () => serviceMedecins.obtenirMesRevenus(pagination),
    staleTime: 1000 * 60 * 5,
  });
}
