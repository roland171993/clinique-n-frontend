// ============================================================
// Hook personnalisé — Services proposés (TanStack Query)
// ============================================================

'use client';

import { useQuery } from '@tanstack/react-query';
import { creerServiceServices } from '@clinique-n/client-api';
import type { ParametresListeServices } from '@clinique-n/client-api';
import { creerClientApiPatient } from '@/lib/api';

/** Hook pour lister les services actifs (GET /services) */
export function useListeServices(parametres: ParametresListeServices = {}) {
  const service = creerServiceServices(creerClientApiPatient());

  return useQuery({
    queryKey: ['services', 'liste', parametres],
    queryFn: () => service.listerServices(parametres),
    staleTime: 1000 * 60 * 10,
  });
}
