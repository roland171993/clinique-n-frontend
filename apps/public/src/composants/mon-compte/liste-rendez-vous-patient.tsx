'use client';
import { useState } from 'react';
import { usesMesRendezVous, useAnnulerRendezVousPatient } from '@/hooks/use-rendez-vous-patient';
import { Chargement, Alerte, Badge, Pagination, Bouton } from '@clinique-n/ui';
import { Calendar, XCircle } from 'lucide-react';
import type { StatutRendezVous } from '@clinique-n/types';

const libellesStatuts: Record<StatutRendezVous, string> = {
  en_attente: 'En attente',
  confirme:   'Confirmé',
  termine:    'Terminé',
  annule:     'Annulé',
  absent:     'Absent',
};

export function ListeRendezVousPatient() {
  const [page, setPage] = useState(1);
  const [statut, setStatut] = useState<string | undefined>();
  const { data, isLoading, isError } = usesMesRendezVous({ page, taille_page: 10, statut });
  const { mutate: annuler, isPending } = useAnnulerRendezVousPatient();

  if (isLoading) return <Chargement texte="Chargement de vos rendez-vous..." />;
  if (isError) return <Alerte variante="destructif"><p>Impossible de charger vos rendez-vous.</p></Alerte>;

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        {(['', 'confirme', 'en_attente', 'termine', 'annule'] as const).map((s) => (
          <button
            key={s}
            onClick={() => { setStatut(s || undefined); setPage(1); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              (statut ?? '') === s
                ? 'bg-primary text-primary-foreground'
                : 'border hover:bg-accent'
            }`}
          >
            {s === '' ? 'Tous' : libellesStatuts[s as StatutRendezVous]}
          </button>
        ))}
      </div>

      {data?.donnees.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Calendar className="h-10 w-10 mx-auto mb-3 opacity-30" />
          <p>Aucun rendez-vous trouvé</p>
        </div>
      ) : (
        <div className="space-y-3">
          {data?.donnees.map((rdv) => (
            <div
              key={rdv.id}
              className="rounded-2xl border bg-card p-4 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-lg shrink-0">
                  🏥
                </div>
                <div>
                  <p className="text-sm font-semibold">Dr. #{rdv.medecin_id}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(rdv.date_debut).toLocaleDateString('fr-FR', { dateStyle: 'long' })}
                    {' '}à{' '}
                    {new Date(rdv.date_debut).toLocaleTimeString('fr-FR', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                  <p className="text-xs font-semibold text-primary mt-0.5">
                    {rdv.montant_total} {rdv.devise}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Badge
                  variante={
                    rdv.statut === 'confirme' ? 'succes' :
                    rdv.statut === 'annule'   ? 'destructif' : 'avertissement'
                  }
                >
                  {libellesStatuts[rdv.statut]}
                </Badge>
                {(rdv.statut === 'en_attente' || rdv.statut === 'confirme') && (
                  <Bouton
                    variante="fantome"
                    taille="icone"
                    disabled={isPending}
                    onClick={() => annuler({ id: rdv.id })}
                    title="Annuler ce rendez-vous"
                  >
                    <XCircle className="h-4 w-4 text-destructive" />
                  </Bouton>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {data && data.nombre_pages > 1 && (
        <div className="flex justify-center">
          <Pagination pageActuelle={page} nombrePages={data.nombre_pages} onChangerPage={setPage} />
        </div>
      )}
    </div>
  );
}
