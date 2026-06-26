import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Mes Factures | Clinique N' };

export default function PageMesFactures() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Mes Factures</h1>
        <p className="text-muted-foreground">Téléchargez vos factures PDF</p>
      </div>
      <div className="rounded-2xl border bg-card p-6 text-center text-muted-foreground h-48 flex items-center justify-center">
        🧾 Historique factures + téléchargement PDF (API Python /factures/moi) — Sprint 4
      </div>
    </div>
  );
}
