// ============================================================
// Hook personnalisé — FAQ publique (TanStack Query)
// ============================================================

'use client';

import { useQuery } from '@tanstack/react-query';
import { creerServiceFaq } from '@clinique-n/client-api';
import { clientApiPublic } from '@/lib/api';

const serviceFaq = creerServiceFaq(clientApiPublic);

/** Hook — Liste des questions fréquentes actives */
export function useFaqs(parametres: { page?: number; per_page?: number; category?: string } = {}) {
  return useQuery({
    queryKey: ['faqs', parametres],
    queryFn: () => serviceFaq.listerFaqs({ per_page: 100, ...parametres }),
    staleTime: 1000 * 60 * 30,
  });
}
