// ============================================================
// Hook personnalisé — Créneaux disponibles d'un médecin (TanStack Query)
// ============================================================

'use client';

import { useQuery } from '@tanstack/react-query';
import { creerServiceRendezVous } from '@clinique-n/client-api';
import { creerClientApiPatient } from '@/lib/api';

/** Hook — Créneaux disponibles pour un médecin à une date donnée (GET /medecins/{id}/creneaux) */
export function useCreneauxDisponibles(medecinId: number | null, date: string | null) {
  const serviceRdv = creerServiceRendezVous(creerClientApiPatient());

  return useQuery({
    queryKey: ['medecins', 'creneaux', medecinId, date],
    queryFn: () => serviceRdv.obtenirCreneauxDisponibles({ medecin_id: medecinId as number, date: date as string }),
    enabled: !!medecinId && !!date,
    staleTime: 1000 * 30,
  });
}
