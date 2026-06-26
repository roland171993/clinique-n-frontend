// Page d'erreur globale — App Admin
'use client';

import { useEffect } from 'react';
import { Bouton } from '@clinique-n/ui';
import { AlertCircle, RefreshCw, Home } from 'lucide-react';

interface PropsErreur {
  error: Error & { digest?: string };
  reset: () => void;
}

/** Page d'erreur globale Next.js — affichée en cas d'erreur non gérée */
export default function PageErreur({ error, reset }: PropsErreur) {
  useEffect(() => {
    // Journaliser l'erreur (à connecter à Sentry en production)
    console.error('[Admin] Erreur non gérée:', error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
        <AlertCircle className="h-8 w-8 text-destructive" />
      </div>
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold">Une erreur est survenue</h1>
        <p className="text-muted-foreground max-w-md">
          Une erreur inattendue s&apos;est produite dans le tableau de bord.
          {error.digest && (
            <span className="block text-xs mt-1 font-mono text-muted-foreground/60">
              Code : {error.digest}
            </span>
          )}
        </p>
      </div>
      <div className="flex gap-3">
        <Bouton onClick={reset} variante="contour">
          <RefreshCw className="h-4 w-4" />
          Réessayer
        </Bouton>
        <Bouton onClick={() => { window.location.href = '/tableau-de-bord'; }}>
          <Home className="h-4 w-4" />
          Tableau de bord
        </Bouton>
      </div>
    </div>
  );
}
