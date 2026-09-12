import type { Metadata } from 'next';
import { OngletsParametres } from '@/composants/parametres/onglets-parametres';

export const metadata: Metadata = { title: 'Paramètres | Clinique N Admin' };

export default function PageParametres() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Paramètres</h1>
        <p className="text-muted-foreground">Configuration générale de la plateforme</p>
      </div>
      <OngletsParametres />
    </div>
  );
}
