'use client';
import { useState } from 'react';
import { usesMesRendezVous, useAnnulerRendezVousPatient } from '@/hooks/use-rendez-vous-patient';
import {
  Chargement, Alerte, Badge, Pagination, Bouton,
  Dialogue, DialogueContenu, DialogueTitre, DialogueDescription, DialoguePied,
} from '@clinique-n/ui';
import { Calendar, XCircle } from 'lucide-react';
import type { StatutRendezVous } from '@clinique-n/types';

const libellesStatuts: Record<StatutRendezVous, string> = {
  pending:   'En attente',
  confirmed: 'Confirmé',
  completed: 'Terminé',
  cancelled: 'Annulé',
  no_show:   'Absent',
};

export function ListeRendezVousPatient() {
  const [page, setPage] = useState(1);
  const [statut, setStatut] = useState<string | undefined>();
  const [rdvAAnnulerId, setRdvAAnnulerId] = useState<number | null>(null);
  const [motifAnnulation, setMotifAnnulation] = useState('');
  const { data, isLoading, isError } = usesMesRendezVous({ page, taille_page: 10, statut });
  const { mutate: annuler, isPending } = useAnnulerRendezVousPatient();

  const confirmerAnnulation = () => {
    if (rdvAAnnulerId === null || motifAnnulation.trim().length < 5) return;
    annuler(
      { id: rdvAAnnulerId, motif: motifAnnulation.trim() },
      { onSuccess: () => { setRdvAAnnulerId(null); setMotifAnnulation(''); } },
    );
  };

  if (isLoading) return <Chargement texte="Chargement de vos rendez-vous..." />;
  if (isError) return <Alerte variante="destructif"><p>Impossible de charger vos rendez-vous.</p></Alerte>;

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        {(['', 'confirmed', 'pending', 'completed', 'cancelled'] as const).map((s) => (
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

      {data?.data.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Calendar className="h-10 w-10 mx-auto mb-3 opacity-30" />
          <p>Aucun rendez-vous trouvé</p>
        </div>
      ) : (
        <div className="space-y-3">
          {data?.data.map((rdv) => (
            <div
              key={rdv.id}
              className="rounded-2xl border bg-card p-4 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-lg shrink-0">
                  🏥
                </div>
                <div>
                  {/* TODO: le backend ne renvoie pas de nom de médecin dénormalisé sur le RDV. */}
                  <p className="text-sm font-semibold">Dr. #{rdv.id_medecin}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(rdv.programme_le).toLocaleDateString('fr-FR', { dateStyle: 'long' })}
                    {' '}à{' '}
                    {new Date(rdv.programme_le).toLocaleTimeString('fr-FR', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                  <p className="text-xs font-semibold text-primary mt-0.5">
                    {/* Pas de champ devise renvoyé par l'API — XAF par défaut côté backend. */}
                    {rdv.montant} XAF
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Badge
                  variante={
                    rdv.statut === 'confirmed' ? 'succes' :
                    rdv.statut === 'cancelled' ? 'destructif' : 'avertissement'
                  }
                >
                  {libellesStatuts[rdv.statut]}
                </Badge>
                {(rdv.statut === 'pending' || rdv.statut === 'confirmed') && (
                  <Bouton
                    variante="fantome"
                    taille="icone"
                    disabled={isPending}
                    onClick={() => { setRdvAAnnulerId(rdv.id); setMotifAnnulation(''); }}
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

      {data && data.total_pages > 1 && (
        <div className="flex justify-center">
          <Pagination pageActuelle={page} nombrePages={data.total_pages} onChangerPage={setPage} />
        </div>
      )}

      <Dialogue open={rdvAAnnulerId !== null} onOpenChange={(ouvert: boolean) => { if (!ouvert) setRdvAAnnulerId(null); }}>
        <DialogueContenu>
          <DialogueTitre>Annuler le rendez-vous</DialogueTitre>
          <DialogueDescription>
            Merci d&apos;indiquer le motif de l&apos;annulation (5 caractères minimum).
          </DialogueDescription>
          <textarea
            value={motifAnnulation}
            onChange={(e) => setMotifAnnulation(e.target.value)}
            placeholder="Ex : Empêchement de dernière minute"
            rows={3}
            className="w-full rounded-lg border px-3 py-2 text-sm"
          />
          <DialoguePied>
            <Bouton variante="secondaire" onClick={() => setRdvAAnnulerId(null)}>
              Retour
            </Bouton>
            <Bouton
              variante="destructif"
              disabled={motifAnnulation.trim().length < 5 || isPending}
              onClick={confirmerAnnulation}
            >
              Confirmer l&apos;annulation
            </Bouton>
          </DialoguePied>
        </DialogueContenu>
      </Dialogue>
    </div>
  );
}
