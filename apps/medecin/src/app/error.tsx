'use client';
import { useEffect } from 'react';
import { Bouton } from '@clinique-n/ui';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface PropsErreur { error: Error & { digest?: string }; reset: () => void; }

export default function PageErreur({ error, reset }: PropsErreur) {
  useEffect(() => { console.error('[Médecin] Erreur:', error); }, [error]);
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
        <AlertCircle className="h-8 w-8 text-destructive" />
      </div>
      <div className="text-center">
        <h1 className="text-2xl font-bold">Erreur inattendue</h1>
        <p className="text-muted-foreground mt-1">Une erreur s&apos;est produite dans votre espace médecin.</p>
      </div>
      <div className="flex gap-3">
        <Bouton onClick={reset} variante="contour"><RefreshCw className="h-4 w-4" /> Réessayer</Bouton>
        <Bouton onClick={() => { window.location.href = '/agenda'; }}>Retour à l&apos;agenda</Bouton>
      </div>
    </div>
  );
}
