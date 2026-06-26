'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SessionProvider } from 'next-auth/react';
import { useState } from 'react';
import type { Session } from 'next-auth';

interface PropsFournisseurs {
  children: React.ReactNode;
  session: Session | null;
}

/** Fournisseurs globaux — App Public Patient */
export function Fournisseurs({ children, session }: PropsFournisseurs) {
  const [clientRequetes] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 10, // Cache plus long pour données publiques
            refetchOnWindowFocus: false,
            retry: 2,
          },
        },
      }),
  );

  return (
    <SessionProvider session={session}>
      <QueryClientProvider client={clientRequetes}>
        {children}
      </QueryClientProvider>
    </SessionProvider>
  );
}
