// ============================================================
// Hook personnalisé — Statistiques du tableau de bord Admin
// ============================================================

'use client';

import { useQuery } from '@tanstack/react-query';
import { creerClientApiClient } from '@/lib/api';

interface StatistiquesPlateforme {
  total_patients: number;
  total_medecins: number;
  total_cliniques: number;
  rendez_vous_ce_mois: number;
  revenus_ce_mois: number;
  devise: string;
  taux_occupation: number;
  patients_nouveaux_ce_mois: number;
  rendez_vous_en_attente: number;
  factures_en_attente: number;
}

/** Hook — Statistiques globales du tableau de bord */
export function useStatistiquesPlateforme() {
  const clientApi = creerClientApiClient();

  return useQuery({
    queryKey: ['statistiques', 'plateforme'],
    queryFn: () => clientApi.obtenir<StatistiquesPlateforme>('/admin/statistiques'),
    staleTime: 1000 * 60 * 5, // Rafraîchir toutes les 5 minutes
    refetchInterval: 1000 * 60 * 10, // Auto-rafraîchissement toutes les 10 min
  });
}

interface StatistiquesRendezVous {
  par_statut: Record<string, number>;
  par_medecin: Array<{ medecin: string; total: number }>;
  par_jour: Array<{ date: string; total: number }>;
}

/** Hook — Statistiques des rendez-vous (graphiques) */
export function useStatistiquesRendezVous(
  periode: 'semaine' | 'mois' | 'trimestre' = 'mois',
) {
  const clientApi = creerClientApiClient();

  return useQuery({
    queryKey: ['statistiques', 'rendez-vous', periode],
    queryFn: () =>
      clientApi.obtenir<StatistiquesRendezVous>('/admin/statistiques/rendez-vous', { periode }),
    staleTime: 1000 * 60 * 10,
  });
}
