import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Consultations | Clinique N Admin' };

export default function PageConsultations() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Consultations</h1>
        <p className="text-muted-foreground">
          Supervision des dossiers de consultation — données chiffrées AES-256
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { libelle: 'Consultations ce mois', valeur: '284', icone: '📋' },
          { libelle: 'Ordonnances émises', valeur: '156', icone: '📄' },
          { libelle: 'Patients suivis', valeur: '847', icone: '👥' },
        ].map((stat) => (
          <div key={stat.libelle} className="rounded-xl border bg-card p-4">
            <div className="text-2xl mb-1">{stat.icone}</div>
            <div className="text-2xl font-bold">{stat.valeur}</div>
            <div className="text-sm text-muted-foreground">{stat.libelle}</div>
          </div>
        ))}
      </div>
      <div className="rounded-xl border bg-card p-6 text-center text-muted-foreground h-64 flex items-center justify-center">
        🔒 Liste des consultations supervisée (accès admin — Sprint 3)<br />
        <span className="text-xs mt-2 block">Données déchiffrées uniquement à la demande explicite</span>
      </div>
    </div>
  );
}
