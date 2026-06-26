import type { Metadata } from 'next';
import FormulaireConnexion from '@/composants/auth/formulaire-connexion';

export const metadata: Metadata = {
  title: 'Connexion — Clinique N Admin',
  description: 'Connectez-vous à votre espace administrateur Clinique N',
};

/** Page de connexion administrateur */
export default function PageConnexion() {
  return (
    <div className="rounded-xl border bg-card p-8 shadow-sm">
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Connexion</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Entrez vos identifiants pour accéder au tableau de bord
        </p>
      </div>
      <FormulaireConnexion />
    </div>
  );
}
