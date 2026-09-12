'use client';
// Étape 4 — Paiement / confirmation de la réservation
import { useState } from 'react';
import { useStoreReservation, type PasserellePaiement } from '@/store/reservation';
import { useCreerRendezVous } from '@/hooks/use-rendez-vous-patient';
import { Alerte } from '@clinique-n/ui';
import { Loader2, ChevronLeft, Shield, Banknote } from 'lucide-react';

const passerelles: Array<{ id: PasserellePaiement; nom: string; logo: string; description: string }> = [
  { id: 'stripe', nom: 'Carte bancaire', logo: '💳', description: 'Visa, Mastercard, Apple Pay, Google Pay' },
  { id: 'paypal', nom: 'PayPal', logo: '🔵', description: 'Paiement international sécurisé' },
  { id: 'especes', nom: 'Espèces à la clinique', logo: '💵', description: 'Payer sur place le jour du rendez-vous' },
];

export function EtapePaiement() {
  const {
    labelMedecin, nomService, prixService, honorairesConsultation, creneauISO,
    medecinId, idClinique, motifConsultation, passerelleId,
    definirPasserelle, definirRendezVousCreee, allerEtape,
  } = useStoreReservation();
  const [erreurLocale, setErreurLocale] = useState<string | null>(null);

  const { mutate: creerRdv, isPending, isError, error } = useCreerRendezVous();

  const montantAffiche = prixService ?? honorairesConsultation ?? 0;

  const confirmerReservation = () => {
    setErreurLocale(null);
    if (!medecinId || !idClinique || !creneauISO) {
      setErreurLocale('Informations de réservation incomplètes. Veuillez recommencer.');
      return;
    }

    const notes = [nomService ? `Service : ${nomService}` : null, motifConsultation || null]
      .filter(Boolean)
      .join(' — ');
    const passerelleReelle = passerelleId && passerelleId !== 'especes' ? passerelleId : null;

    creerRdv({
      id_clinique: idClinique,
      id_medecin: medecinId,
      programme_le: creneauISO,
      type: 'in_person',
      ...(notes ? { notes } : {}),
      ...(honorairesConsultation != null ? { honoraires_consultation: honorairesConsultation } : {}),
      ...(passerelleReelle ? { passerelle_paiement: passerelleReelle } : {}),
    }, {
      onSuccess: (rdv) => definirRendezVousCreee(rdv.id, rdv.reference),
    });
  };

  return (
    <div className="space-y-5">
      <div>
        <button
          onClick={() => allerEtape('selection-creneau')}
          className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 mb-3"
        >
          <ChevronLeft className="h-3.5 w-3.5" /> Modifier le créneau
        </button>
        <h2 className="text-xl font-semibold">Paiement</h2>
      </div>

      <div className="rounded-xl bg-muted/50 border p-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Médecin</span>
          <span className="font-medium">{labelMedecin ?? '—'}</span>
        </div>
        {nomService && (
          <div className="flex justify-between">
            <span className="text-muted-foreground">Service</span>
            <span className="font-medium">{nomService}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span className="text-muted-foreground">Date & heure</span>
          <span className="font-medium">
            {creneauISO
              ? new Date(creneauISO).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' })
              : '—'}
          </span>
        </div>
        <div className="flex justify-between border-t pt-2 mt-2">
          <span className="font-semibold">Total estimé</span>
          <span className="font-bold text-lg text-primary">{montantAffiche.toLocaleString('fr-FR')} FCFA</span>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Mode de paiement</label>
        {passerelles.map((p) => (
          <button
            key={p.id}
            onClick={() => definirPasserelle(p.id)}
            className={`w-full flex items-center gap-4 p-3.5 rounded-xl border transition-all text-left ${
              passerelleId === p.id
                ? 'border-primary bg-primary/5'
                : 'hover:border-primary/50 hover:bg-primary/5'
            }`}
          >
            <span className="text-2xl">{p.logo}</span>
            <div>
              <p className="text-sm font-semibold">{p.nom}</p>
              <p className="text-xs text-muted-foreground">{p.description}</p>
            </div>
            {passerelleId === p.id && (
              <div className="ml-auto h-4 w-4 rounded-full bg-primary" />
            )}
          </button>
        ))}
      </div>

      {(isError || erreurLocale) && (
        <Alerte variante="destructif">
          <p className="text-sm">{erreurLocale ?? (error as Error)?.message ?? 'Erreur lors de la réservation'}</p>
        </Alerte>
      )}

      <button
        onClick={confirmerReservation}
        disabled={!passerelleId || isPending}
        className="w-full inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isPending ? (
          <><Loader2 className="h-4 w-4 animate-spin" /> Réservation en cours...</>
        ) : passerelleId === 'especes' ? (
          <><Banknote className="h-4 w-4" /> Confirmer le rendez-vous (paiement sur place)</>
        ) : (
          <><Shield className="h-4 w-4" /> Confirmer et payer {montantAffiche.toLocaleString('fr-FR')} FCFA</>
        )}
      </button>

      <p className="text-xs text-center text-muted-foreground">
        🔒 Annulation gratuite jusqu&apos;à 24h avant le rendez-vous
      </p>
    </div>
  );
}
