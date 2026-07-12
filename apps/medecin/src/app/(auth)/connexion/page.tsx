import type { Metadata } from 'next';
import FormulaireConnexion from '@/composants/auth/formulaire-connexion';

export const metadata: Metadata = { title: 'Connexion | Clinique N Médecin' };

export default function PageConnexion() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-50 to-teal-100 p-4">
      <div className="w-full max-w-md rounded-xl border bg-card p-8 shadow-sm">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white text-xl">
            🩺
          </div>
          <h1 className="text-2xl font-bold">Espace Médecin</h1>
          <p className="text-sm text-muted-foreground mt-1">Clinique N</p>
        </div>
        <FormulaireConnexion />
      </div>
    </main>
  );
}
