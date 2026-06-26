import type { Metadata } from 'next';
import Link from 'next/link';
import { ListeRendezVousPatient } from '@/composants/mon-compte/liste-rendez-vous-patient';

export const metadata: Metadata = { title: 'Mes Rendez-vous | Clinique N' };

export default function PageMesRendezVous() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Mes Rendez-vous</h1>
          <p className="text-muted-foreground">Historique et rendez-vous à venir</p>
        </div>
        <Link
          href="/reservation"
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          + Nouveau rendez-vous
        </Link>
      </div>
      <ListeRendezVousPatient />
    </div>
  );
}
