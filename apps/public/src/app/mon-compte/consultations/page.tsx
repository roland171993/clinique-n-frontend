import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Mes Consultations | Clinique N' };

export default function PageMesConsultations() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Mes Consultations</h1>
        <p className="text-muted-foreground">Vos dossiers médicaux sécurisés — chiffrement AES-256</p>
      </div>
      <div className="rounded-2xl border bg-primary/5 p-4 flex items-center gap-3">
        <span className="text-2xl">🔒</span>
        <div>
          <p className="text-sm font-medium">Données chiffrées et protégées</p>
          <p className="text-xs text-muted-foreground">Seuls vous et votre médecin avez accès à vos données médicales</p>
        </div>
      </div>
      <div className="rounded-2xl border bg-card p-6 text-center text-muted-foreground h-48 flex items-center justify-center">
        📋 Historique des consultations + ordonnances téléchargeables (Sprint 3)
      </div>
    </div>
  );
}
