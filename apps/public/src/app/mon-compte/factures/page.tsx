import type { Metadata } from 'next';
import { ListeFacturesPatient } from '@/composants/mon-compte/liste-factures-patient';

export const metadata: Metadata = { title: 'Mes Factures | Clinique N' };

export default function PageMesFactures() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Mes Factures</h1>
        <p className="text-muted-foreground">Téléchargez vos factures PDF</p>
      </div>
      <ListeFacturesPatient />
    </div>
  );
}
