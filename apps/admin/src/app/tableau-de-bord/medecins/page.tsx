import type { Metadata } from 'next';
import { ListeMedecins } from '@/composants/medecins/liste-medecins';

export const metadata: Metadata = { title: 'Médecins | Clinique N Admin' };

export default function PageMedecins() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Médecins</h1>
        <p className="text-muted-foreground">Gérez les médecins et leurs profils</p>
      </div>
      <ListeMedecins />
    </div>
  );
}
