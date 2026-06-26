import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Mon Profil | Clinique N' };

export default function PageMonProfil() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Mon Profil</h1>
        <p className="text-muted-foreground">Gérez vos informations personnelles</p>
      </div>
      <div className="rounded-2xl border bg-card p-6 text-center text-muted-foreground h-48 flex items-center justify-center">
        👤 Formulaire de profil patient (informations personnelles, adresse, photo) — Sprint 2
      </div>
    </div>
  );
}
