// ============================================================
// Fournisseurs de contexte — App Admin
// TanStack Query + next-auth SessionProvider
// ============================================================

'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { SessionProvider } from 'next-auth/react';
import { useState } from 'react';
import type { Session } from 'next-auth';

interface PropsFournisseurs {
  children: React.ReactNode;
  session: Session | null;
}

/**
 * Fournisseurs globaux de l'application Admin
 * Wraps : SessionProvider (auth) + QueryClientProvider (cache API)
 */
export function Fournisseurs({ children, session }: PropsFournisseurs) {
  // Créer une instance QueryClient stable entre les rendus
  const [clientRequetes] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 2,     // Données fraîches pendant 2 minutes
            refetchOnWindowFocus: true,     // Rafraîchir au focus de la fenêtre
            retry: 2,                       // 2 tentatives en cas d'erreur réseau
          },
          mutations: {
            retry: 1,
          },
        },
      }),
  );

  return (
    <SessionProvider session={session}>
      <QueryClientProvider client={clientRequetes}>
        {children}
        {/* Outils de développement TanStack Query (désactivés en production) */}
        {process.env.NODE_ENV === 'development' && (
          <ReactQueryDevtools initialIsOpen={false} />
        )}
      </QueryClientProvider>
    </SessionProvider>
  );
}
