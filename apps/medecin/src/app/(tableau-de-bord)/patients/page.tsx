import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Mes Patients | Clinique N Médecin' };

export default function PagePatients() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Mes Patients</h1>
        <p className="text-muted-foreground">Accès aux dossiers médicaux de vos patients</p>
      </div>
      <div className="rounded-xl border bg-card p-6 text-center text-muted-foreground h-64 flex items-center justify-center">
        👥 Liste patients + accès dossiers médicaux (données chiffrées AES-256) — Sprint 3
      </div>
    </div>
  );
}
