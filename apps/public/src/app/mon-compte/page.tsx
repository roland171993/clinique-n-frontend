import type { Metadata } from 'next';
import { FormulaireProfil } from '@/composants/mon-compte/formulaire-profil';

export const metadata: Metadata = { title: 'Mon Profil | Clinique N' };

export default function PageMonProfil() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Mon Profil</h1>
        <p className="text-muted-foreground">Gérez vos informations personnelles</p>
      </div>
      <FormulaireProfil />
    </div>
  );
}
