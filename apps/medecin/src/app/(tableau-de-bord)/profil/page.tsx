import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Mon Profil | Clinique N Médecin' };

export default function PageProfil() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Mon Profil Public</h1>
        <p className="text-muted-foreground">Informations visibles par les patients lors de la recherche</p>
      </div>
      <div className="rounded-xl border bg-card p-6 text-center text-muted-foreground h-64 flex items-center justify-center">
        👤 Formulaire profil médecin : photo, spécialité, biographie, horaires, services — Sprint 2
      </div>
    </div>
  );
}
