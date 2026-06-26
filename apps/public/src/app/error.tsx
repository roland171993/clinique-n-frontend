'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface PropsErreur { error: Error & { digest?: string }; reset: () => void; }

export default function PageErreur({ error, reset }: PropsErreur) {
  useEffect(() => { console.error('[Public] Erreur:', error); }, [error]);
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
        <AlertCircle className="h-8 w-8 text-red-600" />
      </div>
      <div className="text-center">
        <h1 className="text-2xl font-bold">Quelque chose s&apos;est mal passé</h1>
        <p className="text-muted-foreground mt-1">Une erreur inattendue est survenue. Veuillez réessayer.</p>
      </div>
      <div className="flex gap-3">
        <button onClick={reset} className="inline-flex h-9 items-center gap-2 rounded-md border px-4 text-sm font-medium hover:bg-accent">
          <RefreshCw className="h-4 w-4" /> Réessayer
        </button>
        <Link href="/" className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90">
          Retour à l&apos;accueil
        </Link>
      </div>
    </div>
  );
}
