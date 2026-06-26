import type { Metadata } from 'next';
import { GraphiqueRevenusMedecin } from '@/composants/revenus/graphique-revenus-medecin';

export const metadata: Metadata = { title: 'Mes Revenus | Clinique N Médecin' };

export default function PageRevenus() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Mes Revenus</h1>
        <p className="text-muted-foreground">Commissions et historique des paiements</p>
      </div>

      <GraphiqueRevenusMedecin />

      <div className="rounded-xl border bg-card p-6 text-center text-muted-foreground h-48 flex items-center justify-center">
        📊 Tableau détaillé des commissions par rendez-vous (Sprint suivant)
      </div>
    </div>
  );
}
