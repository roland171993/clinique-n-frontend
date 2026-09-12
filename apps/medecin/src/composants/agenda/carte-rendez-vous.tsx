'use client';
// Carte d'un rendez-vous dans l'agenda du médecin
import { Bouton, Badge } from '@clinique-n/ui';
import { CheckCircle, ClipboardList, Clock, UserX } from 'lucide-react';
import { useConfirmerRendezVous, useTerminerRendezVous, useMarquerAbsent } from '@/hooks/use-agenda';
import type { RendezVous, StatutRendezVous } from '@clinique-n/types';

const CONFIG_STATUT_DEFAUT = { libelle: 'Inconnu', variante: 'defaut' as const };

// Valeurs alignées sur AppointmentStatus (python-api/app/modules/rendez_vous/domain/entites.py) —
// le backend renvoie ces libellés anglais, pas de traduction côté API.
const configStatuts: Record<
  StatutRendezVous,
  { libelle: string; variante: 'avertissement' | 'succes' | 'secondaire' | 'destructif' | 'defaut' }
> = {
  pending:   { libelle: 'En attente', variante: 'avertissement' },
  confirmed: { libelle: 'Confirmé',   variante: 'succes' },
  completed: { libelle: 'Terminé',    variante: 'secondaire' },
  cancelled: { libelle: 'Annulé',     variante: 'destructif' },
  no_show:   { libelle: 'Absent',     variante: 'destructif' },
};

interface PropsCarteRendezVous {
  rdv: RendezVous;
  nomPatient?: string;
  nomService?: string;
  onOuvrirConsultation?: (rdvId: number) => void;
}

export function CarteRendezVous({ rdv, nomPatient, nomService, onOuvrirConsultation }: PropsCarteRendezVous) {
  const { mutate: confirmer, isPending: confirmationEnCours } = useConfirmerRendezVous();
  const { mutate: terminer, isPending: terminaisonEnCours } = useTerminerRendezVous();
  const { mutate: marquerAbsent, isPending: marquageAbsentEnCours } = useMarquerAbsent();

  // programme_le est l'heure de début ; l'API ne renvoie pas de date_fin, on la calcule via duree_minutes.
  const dateDebut = new Date(rdv.programme_le);
  const dateFin = new Date(dateDebut.getTime() + rdv.duree_minutes * 60_000);
  const heureDebut = dateDebut.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const heureFin   = dateFin.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const config = configStatuts[rdv.statut] ?? CONFIG_STATUT_DEFAUT;

  return (
    <div className="rounded-xl border bg-card p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="text-center shrink-0">
            <p className="text-sm font-bold text-primary">{heureDebut}</p>
            <p className="text-xs text-muted-foreground">{heureFin}</p>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold truncate">
                {/* TODO: le backend ne renvoie pas de nom de patient dénormalisé sur le RDV — nomPatient doit venir d'un fetch séparé (liste patients). */}
                {nomPatient ?? `Patient #${rdv.id_patient}`}
              </p>
              <Badge variante={config.variante}>{config.libelle}</Badge>
            </div>
            <p className="text-xs text-muted-foreground truncate mt-0.5">
              {/* TODO: pas de service lié au RDV côté backend — nomService doit venir d'ailleurs si besoin. */}
              {nomService ?? rdv.reference}
            </p>
            {rdv.notes && (
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <Clock className="h-3 w-3" /> {rdv.notes}
              </p>
            )}
          </div>
        </div>
        <div className="text-right shrink-0">
          {/* Pas de champ devise renvoyé par l'API — XAF par défaut côté backend. */}
          <p className="text-sm font-bold">{rdv.montant} XAF</p>
        </div>
      </div>

      {(rdv.statut === 'pending' || rdv.statut === 'confirmed') && (
        <div className="flex gap-2 mt-3 pt-3 border-t">
          {rdv.statut === 'pending' && (
            <Bouton
              taille="petit" className="flex-1"
              disabled={confirmationEnCours}
              onClick={() => confirmer(rdv.id)}
            >
              <CheckCircle className="h-3.5 w-3.5" /> Confirmer
            </Bouton>
          )}
          {rdv.statut === 'confirmed' && (
            <>
              <Bouton
                taille="petit" variante="secondaire" className="flex-1"
                onClick={() => onOuvrirConsultation?.(rdv.id)}
              >
                <ClipboardList className="h-3.5 w-3.5" /> Consultation
              </Bouton>
              <Bouton
                taille="petit" className="flex-1"
                disabled={terminaisonEnCours}
                onClick={() => terminer(rdv.id)}
              >
                <CheckCircle className="h-3.5 w-3.5" /> Terminer
              </Bouton>
              <Bouton
                taille="petit" variante="destructif"
                disabled={marquageAbsentEnCours}
                onClick={() => marquerAbsent(rdv.id)}
                title="Marquer le patient absent"
              >
                <UserX className="h-3.5 w-3.5" />
              </Bouton>
            </>
          )}
        </div>
      )}
    </div>
  );
}
