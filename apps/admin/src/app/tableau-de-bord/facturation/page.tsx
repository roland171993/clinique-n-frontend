import type { Metadata } from 'next';
import { ListeFactures } from '@/composants/facturation/liste-factures';

export const metadata: Metadata = { title: 'Facturation | Clinique N Admin' };

export default function PageFacturation() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Facturation</h1>
        <p className="text-muted-foreground">Gestion des factures et paiements</p>
      </div>
      <ListeFactures />
    </div>
  );
}
