import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Médecins | Clinique N Admin' };

export default function PageMedecins() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Médecins</h1>
        <p className="text-muted-foreground">Gérez les médecins et leurs profils</p>
      </div>
      <div className="rounded-xl border bg-card p-6 text-center text-muted-foreground h-64 flex items-center justify-center">
        🩺 Liste des médecins (Sprint 2)
      </div>
    </div>
  );
}
