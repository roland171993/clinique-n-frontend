import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Facturation | Clinique N Admin' };

export default function PageFacturation() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Facturation</h1>
        <p className="text-muted-foreground">Gestion des factures et paiements</p>
      </div>
      <div className="rounded-xl border bg-card p-6 text-center text-muted-foreground h-64 flex items-center justify-center">
        💳 Tableau de facturation (Sprint 4)
      </div>
    </div>
  );
}
