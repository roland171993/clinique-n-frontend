'use client';
// Hook TanStack Query — Revenus du médecin connecté
import { useQuery } from '@tanstack/react-query';
import { creerServiceMedecins } from '@clinique-n/client-api';
import { creerClientApiClient } from '@/lib/api';

export function useRevenus(periode: 'semaine' | 'mois' | 'trimestre' | 'annee') {
  const serviceMedecins = creerServiceMedecins(creerClientApiClient());

  return useQuery({
    queryKey: ['medecin', 'revenus', periode],
    queryFn: () => serviceMedecins.obtenirMesRevenus(periode),
    staleTime: 1000 * 60 * 10,
    placeholderData: {
      total: 12450,
      commissions: 1245,
      periodes: Array.from({ length: 7 }, (_, i) => ({
        date: new Date(Date.now() - (6 - i) * 86400000).toISOString().split('T')[0] ?? '',
        montant: 800 + Math.floor(Math.random() * 1200),
      })),
    },
  });
}
