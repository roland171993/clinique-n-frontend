import type { Metadata } from 'next';
import { ListeRendezVous } from '@/composants/rendez-vous/liste-rendez-vous';

export const metadata: Metadata = { title: 'Rendez-vous | Clinique N Admin' };

export default function PageRendezVous() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Rendez-vous</h1>
        <p className="text-muted-foreground">Supervision de tous les rendez-vous de la plateforme</p>
      </div>
      <ListeRendezVous />
    </div>
  );
}
