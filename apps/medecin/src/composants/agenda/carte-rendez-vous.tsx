'use client';
// Carte d'un rendez-vous dans l'agenda du médecin
import { Bouton, Badge } from '@clinique-n/ui';
import { CheckCircle, ClipboardList, Clock } from 'lucide-react';
import { useConfirmerRendezVous, useTerminerRendezVous } from '@/hooks/use-agenda';
import type { RendezVous, StatutRendezVous } from '@clinique-n/types';

const configStatuts: Record<
  StatutRendezVous,
  { libelle: string; variante: 'avertissement' | 'succes' | 'secondaire' | 'destructif' | 'defaut' }
> = {
  en_attente: { libelle: 'En attente', variante: 'avertissement' },
  confirme:   { libelle: 'Confirmé',   variante: 'succes' },
  termine:    { libelle: 'Terminé',    variante: 'secondaire' },
  annule:     { libelle: 'Annulé',     variante: 'destructif' },
  absent:     { libelle: 'Absent',     variante: 'destructif' },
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

  const heureDebut = new Date(rdv.date_debut).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const heureFin   = new Date(rdv.date_fin).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const config = configStatuts[rdv.statut];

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
                {nomPatient ?? `Patient #${rdv.patient_id}`}
              </p>
              <Badge variante={config.variante}>{config.libelle}</Badge>
            </div>
            <p className="text-xs text-muted-foreground truncate mt-0.5">
              {nomService ?? `Service #${rdv.service_id}`}
            </p>
            {rdv.motif && (
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <Clock className="h-3 w-3" /> {rdv.motif}
              </p>
            )}
          </div>
        </div>
        <div className="text-right shrink-0">
          <p className="text-sm font-bold">{rdv.montant_total} {rdv.devise}</p>
        </div>
      </div>

      {(rdv.statut === 'en_attente' || rdv.statut === 'confirme') && (
        <div className="flex gap-2 mt-3 pt-3 border-t">
          {rdv.statut === 'en_attente' && (
            <Bouton
              taille="petit" className="flex-1"
              disabled={confirmationEnCours}
              onClick={() => confirmer(rdv.id)}
            >
              <CheckCircle className="h-3.5 w-3.5" /> Confirmer
            </Bouton>
          )}
          {rdv.statut === 'confirme' && (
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
            </>
          )}
        </div>
      )}
    </div>
  );
}
