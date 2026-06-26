'use client';
// Liste des RDV du jour pour le médecin
import { useAgendaDuJour } from '@/hooks/use-agenda';
import { CarteRendezVous } from './carte-rendez-vous';
import { Chargement, Alerte } from '@clinique-n/ui';
import { CalendarX } from 'lucide-react';

interface PropsListeRdvDuJour {
  date: string;
  onOuvrirConsultation?: (rdvId: number) => void;
}

export function ListeRdvDuJour({ date, onOuvrirConsultation }: PropsListeRdvDuJour) {
  const { data, isLoading, isError } = useAgendaDuJour(date);

  if (isLoading) return <Chargement texte="Chargement de l'agenda..." />;
  if (isError)
    return (
      <Alerte variante="destructif">
        <p>Impossible de charger les rendez-vous.</p>
      </Alerte>
    );

  const rdvs = data?.donnees ?? [];

  if (rdvs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-muted-foreground gap-3">
        <CalendarX className="h-10 w-10" />
        <p className="text-sm">Aucun rendez-vous pour cette date</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground font-medium">
        {rdvs.length} rendez-vous · {rdvs.filter((r) => r.statut === 'confirme').length} confirmés
      </p>
      {rdvs.map((rdv) => (
        <CarteRendezVous key={rdv.id} rdv={rdv} onOuvrirConsultation={onOuvrirConsultation} />
      ))}
    </div>
  );
}
