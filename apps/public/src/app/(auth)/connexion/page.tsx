import type { Metadata } from 'next';
import Link from 'next/link';
import FormulaireConnexion from '@/composants/auth/formulaire-connexion';

export const metadata: Metadata = {
  title: 'Connexion | Clinique N',
  description: 'Connectez-vous à votre espace patient Clinique N',
};

export default function PageConnexion() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="text-2xl font-bold text-primary">🏥 Clinique N</Link>
          <p className="text-sm text-muted-foreground mt-2">Espace Patient</p>
        </div>
        <div className="rounded-2xl border bg-card p-8 shadow-sm space-y-6">
          <div>
            <h1 className="text-xl font-semibold">Connexion</h1>
            <p className="text-sm text-muted-foreground">Accédez à vos rendez-vous et dossiers médicaux</p>
          </div>
          <FormulaireConnexion />
        </div>
      </div>
    </main>
  );
}
