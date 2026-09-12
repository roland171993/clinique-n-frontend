import type { Metadata } from 'next';
import { PortefeuillePatient } from '@/composants/mon-compte/portefeuille-patient';

export const metadata: Metadata = { title: 'Mon Portefeuille | Clinique N' };

export default function PageMonPortefeuille() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Mon Portefeuille</h1>
        <p className="text-muted-foreground">Solde et historique des transactions</p>
      </div>
      <PortefeuillePatient />
    </div>
  );
}
