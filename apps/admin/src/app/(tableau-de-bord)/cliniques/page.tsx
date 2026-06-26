import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Cliniques | Clinique N Admin' };

export default function PageCliniques() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Cliniques</h1>
        <p className="text-muted-foreground">Gérez les établissements de santé</p>
      </div>
      <div className="rounded-xl border bg-card p-6 text-center text-muted-foreground h-64 flex items-center justify-center">
        🏥 Liste des cliniques (Sprint 2)
      </div>
    </div>
  );
}
