import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Paramètres | Clinique N Admin' };

export default function PageParametres() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Paramètres</h1>
        <p className="text-muted-foreground">Configuration générale de la plateforme</p>
      </div>
      <div className="rounded-xl border bg-card p-6 text-center text-muted-foreground h-64 flex items-center justify-center">
        ⚙️ Paramètres système (Sprint 5)
      </div>
    </div>
  );
}
