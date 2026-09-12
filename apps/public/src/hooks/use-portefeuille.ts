// ============================================================
// Hook personnalisé — Portefeuille du patient connecté (TanStack Query)
// ============================================================

'use client';

import { useQuery } from '@tanstack/react-query';
import { creerServicePortefeuille } from '@clinique-n/client-api';
import { creerClientApiPatient } from '@/lib/api';

export const CLES_CACHE_PORTEFEUILLE = {
  solde: ['portefeuille', 'solde'] as const,
  historique: (filtres: object) => ['portefeuille', 'historique', filtres] as const,
};

/** Hook — Mon portefeuille (solde) */
export function useMonPortefeuille() {
  const servicePortefeuille = creerServicePortefeuille(creerClientApiPatient());

  return useQuery({
    queryKey: CLES_CACHE_PORTEFEUILLE.solde,
    queryFn: () => servicePortefeuille.obtenirMonPortefeuille(),
    staleTime: 1000 * 60 * 2,
  });
}

/** Hook — Historique des transactions du portefeuille */
export function useHistoriquePortefeuille(parametres: { page?: number; per_page?: number }) {
  const servicePortefeuille = creerServicePortefeuille(creerClientApiPatient());

  return useQuery({
    queryKey: CLES_CACHE_PORTEFEUILLE.historique(parametres),
    queryFn: () => servicePortefeuille.obtenirHistorique(parametres),
    staleTime: 1000 * 60 * 2,
  });
}
