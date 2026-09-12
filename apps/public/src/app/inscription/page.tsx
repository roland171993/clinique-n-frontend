import type { Metadata } from 'next';
import Link from 'next/link';
import FormulaireInscription from '@/composants/auth/formulaire-inscription';

export const metadata: Metadata = {
  title: 'Inscription | Clinique N',
  description: 'Créez votre compte patient Clinique N gratuitement.',
};

export default function PageInscription() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="text-2xl font-bold text-primary">🏥 Clinique N</Link>
          <p className="text-sm text-muted-foreground mt-2">Créer votre espace patient</p>
        </div>
        <div className="rounded-2xl border bg-card p-8 shadow-sm space-y-5">
          <div>
            <h1 className="text-xl font-semibold">Inscription gratuite</h1>
            <p className="text-sm text-muted-foreground">Gérez vos rendez-vous et votre santé en toute sécurité</p>
          </div>
          <FormulaireInscription />
        </div>
      </div>
    </main>
  );
}
