'use client';
// Liste des rendez-vous admin avec filtres et actions
import { useState } from 'react';
import { useListeRendezVous, useAnnulerRendezVous } from '@/hooks/use-rendez-vous';
import {
  Tableau, EnTeteTableau, RangeeTableau, CelluleTableau,
  Badge, Chargement, Pagination, Bouton, Alerte,
} from '@clinique-n/ui';
import { Calendar, XCircle } from 'lucide-react';
import type { RendezVous, StatutRendezVous } from '@clinique-n/types';

const libellesStatuts: Record<StatutRendezVous, string> = {
  pending:   'En attente',
  confirmed: 'Confirmé',
  completed: 'Terminé',
  cancelled: 'Annulé',
  no_show:   'Absent',
};

const variantesStatuts: Record<
  StatutRendezVous,
  'defaut' | 'succes' | 'secondaire' | 'destructif' | 'avertissement'
> = {
  pending:   'avertissement',
  confirmed: 'succes',
  completed: 'secondaire',
  cancelled: 'destructif',
  no_show:   'destructif',
};

export function ListeRendezVous() {
  const [page, setPage] = useState(1);
  const [statutFiltre, setStatutFiltre] = useState<string | undefined>();
  const [dateDebut, setDateDebut] = useState('');

  const { data, isLoading, isError } = useListeRendezVous({
    page,
    taille_page: 15,
    statut: statutFiltre,
    date_debut: dateDebut || undefined,
  });
  const { mutate: annuler, isPending: annulationEnCours } = useAnnulerRendezVous();

  if (isLoading) return <Chargement texte="Chargement des rendez-vous..." />;
  if (isError) return <Alerte variante="destructif"><p>Erreur lors du chargement des rendez-vous.</p></Alerte>;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-2 rounded-lg border bg-background px-3">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <input
            type="date"
            value={dateDebut}
            onChange={(e) => { setDateDebut(e.target.value); setPage(1); }}
            className="py-2 bg-transparent text-sm outline-none"
          />
        </div>
        <select
          value={statutFiltre ?? ''}
          onChange={(e) => { setStatutFiltre(e.target.value || undefined); setPage(1); }}
          className="rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
        >
          <option value="">Tous les statuts</option>
          {Object.entries(libellesStatuts).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
        <span className="text-sm text-muted-foreground self-center">
          {data?.total ?? 0} rendez-vous
        </span>
      </div>

      <div className="rounded-xl border bg-card overflow-hidden">
        <Tableau>
          <EnTeteTableau>
            <RangeeTableau>
              {['Date & Heure', 'Patient', 'Médecin', 'Référence', 'Montant', 'Statut', 'Actions'].map((col) => (
                <th
                  key={col}
                  className="h-10 px-4 text-left align-middle text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  {col}
                </th>
              ))}
            </RangeeTableau>
          </EnTeteTableau>
          <tbody>
            {data?.data.length === 0 ? (
              <RangeeTableau>
                <CelluleTableau colSpan={7} className="text-center py-12 text-muted-foreground">
                  Aucun rendez-vous
                </CelluleTableau>
              </RangeeTableau>
            ) : (
              data?.data.map((rdv: RendezVous) => (
                <RangeeTableau key={rdv.id}>
                  <CelluleTableau className="text-sm font-medium">
                    {new Date(rdv.programme_le).toLocaleDateString('fr-FR')}
                    <br />
                    <span className="text-xs text-muted-foreground">
                      {new Date(rdv.programme_le).toLocaleTimeString('fr-FR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </CelluleTableau>
                  {/* TODO: le backend ne renvoie pas de nom dénormalisé — afficher les ids en attendant un fetch séparé. */}
                  <CelluleTableau className="text-sm">Patient #{rdv.id_patient}</CelluleTableau>
                  <CelluleTableau className="text-sm">Dr. #{rdv.id_medecin}</CelluleTableau>
                  <CelluleTableau className="text-sm">{rdv.reference}</CelluleTableau>
                  <CelluleTableau className="text-sm font-medium">
                    {Number(rdv.montant).toLocaleString('fr-FR')} XAF
                  </CelluleTableau>
                  <CelluleTableau>
                    <Badge variante={variantesStatuts[rdv.statut]}>
                      {libellesStatuts[rdv.statut]}
                    </Badge>
                  </CelluleTableau>
                  <CelluleTableau>
                    {rdv.statut !== 'cancelled' && rdv.statut !== 'completed' && (
                      <Bouton
                        variante="fantome"
                        taille="icone"
                        disabled={annulationEnCours}
                        onClick={() => {
                          const motif = window.prompt(
                            "Motif de l'annulation (obligatoire, 5 caractères minimum) :",
                          );
                          if (motif && motif.trim().length >= 5) {
                            annuler({ id: rdv.id, motif: motif.trim() });
                          } else if (motif !== null) {
                            window.alert('Le motif doit contenir au moins 5 caractères.');
                          }
                        }}
                        title="Annuler le rendez-vous"
                      >
                        <XCircle className="h-4 w-4 text-destructive" />
                      </Bouton>
                    )}
                  </CelluleTableau>
                </RangeeTableau>
              ))
            )}
          </tbody>
        </Tableau>
      </div>

      {data && data.total_pages > 1 && (
        <div className="flex justify-center">
          <Pagination pageActuelle={page} nombrePages={data.total_pages} onChangerPage={setPage} />
        </div>
      )}
    </div>
  );
}
