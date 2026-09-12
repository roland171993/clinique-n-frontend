'use client';

import { useState } from 'react';
import { useMesConsultations, useMesOrdonnances } from '@/hooks/use-consultations-patient';
import { Chargement, Alerte, Badge, Pagination } from '@clinique-n/ui';
import { Stethoscope, Pill } from 'lucide-react';

const libellesStatuts: Record<string, string> = {
  open: 'En cours',
  closed: 'Clôturée',
};

export function ListeConsultationsPatient() {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useMesConsultations({ page, per_page: 10 });
  const { data: ordonnances } = useMesOrdonnances();

  if (isLoading) return <Chargement texte="Chargement de vos consultations..." />;
  if (isError) return <Alerte variante="destructif"><p>Impossible de charger vos consultations.</p></Alerte>;

  if (data?.data.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <Stethoscope className="h-10 w-10 mx-auto mb-3 opacity-30" />
        <p>Aucune consultation pour le moment</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {data?.data.map((consultation) => {
          const ordonnancesConsultation = ordonnances?.filter((o) => o.id_consultation === consultation.id) ?? [];
          return (
            <div key={consultation.id} className="rounded-2xl border bg-card p-4 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-lg shrink-0">
                    🩺
                  </div>
                  <div>
                    {/* Le backend ne renvoie pas de nom de médecin dénormalisé sur la consultation. */}
                    <p className="text-sm font-semibold">Dr. #{consultation.id_medecin}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(consultation.date_consultation).toLocaleDateString('fr-FR', { dateStyle: 'long' })}
                    </p>
                    {consultation.motif_principal && (
                      <p className="text-sm mt-1">{consultation.motif_principal}</p>
                    )}
                    {consultation.notes_suivi && (
                      <p className="text-xs text-muted-foreground mt-1">{consultation.notes_suivi}</p>
                    )}
                  </div>
                </div>
                <Badge variante={consultation.statut === 'closed' ? 'succes' : 'avertissement'}>
                  {libellesStatuts[consultation.statut] ?? consultation.statut}
                </Badge>
              </div>

              {ordonnancesConsultation.length > 0 && (
                <div className="pl-14 space-y-2 border-t pt-3">
                  <p className="text-xs font-medium text-muted-foreground flex items-center gap-1">
                    <Pill className="h-3.5 w-3.5" /> Ordonnance{ordonnancesConsultation.length > 1 ? 's' : ''}
                  </p>
                  {ordonnancesConsultation.map((ord) => (
                    <div key={ord.id} className="rounded-lg bg-accent/50 p-2.5 text-sm">
                      <p className="font-medium">
                        {ord.nom_medicament}
                        {ord.est_chronique && <span className="text-xs text-muted-foreground ml-2">(traitement chronique)</span>}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {[ord.posologie, ord.frequence, ord.duree_jours ? `${ord.duree_jours} jours` : null]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                      {ord.instructions && <p className="text-xs text-muted-foreground mt-0.5">{ord.instructions}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {data && data.total_pages > 1 && (
        <div className="flex justify-center">
          <Pagination pageActuelle={page} nombrePages={data.total_pages} onChangerPage={setPage} />
        </div>
      )}
    </div>
  );
}
