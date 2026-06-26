import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Mon Portefeuille | Clinique N' };

export default function PageMonPortefeuille() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Mon Portefeuille</h1>
        <p className="text-muted-foreground">Solde et historique des transactions</p>
      </div>
      <div className="rounded-2xl border bg-card p-6">
        <p className="text-sm text-muted-foreground mb-1">Solde disponible</p>
        <p className="text-4xl font-bold text-primary">0,00 €</p>
        <p className="text-xs text-muted-foreground mt-2">Crédité automatiquement en cas de remboursement de RDV</p>
      </div>
      <div className="rounded-2xl border bg-card p-6 text-center text-muted-foreground h-48 flex items-center justify-center">
        💳 Historique transactions débit/crédit (API Python /portefeuille) — Sprint 4
      </div>
    </div>
  );
}
