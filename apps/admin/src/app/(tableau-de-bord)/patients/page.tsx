import type { Metadata } from 'next';
import { ListePatients } from '@/composants/patients/liste-patients';
import { Bouton } from '@clinique-n/ui';
import { UserPlus } from 'lucide-react';

export const metadata: Metadata = { title: 'Patients | Clinique N Admin' };

export default function PagePatients() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Patients</h1>
          <p className="text-muted-foreground">Gérez les comptes patients de la plateforme</p>
        </div>
        <Bouton>
          <UserPlus className="h-4 w-4" />
          Ajouter un patient
        </Bouton>
      </div>
      <ListePatients />
    </div>
  );
}
