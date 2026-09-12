import type { Metadata } from 'next';
import { ListeCliniques } from '@/composants/cliniques/liste-cliniques';

export const metadata: Metadata = { title: 'Cliniques | Clinique N Admin' };

export default function PageCliniques() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Cliniques</h1>
        <p className="text-muted-foreground">Gérez les établissements de santé</p>
      </div>
      <ListeCliniques />
    </div>
  );
}
