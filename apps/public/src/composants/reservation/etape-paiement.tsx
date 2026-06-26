'use client';
// Étape 4 — Paiement (5 passerelles)
import { useState } from 'react';
import { useStoreReservation } from '@/store/reservation';
import { useCreerRendezVous } from '@/hooks/use-rendez-vous-patient';
import { Alerte } from '@clinique-n/ui';
import { Loader2, ChevronLeft, Shield } from 'lucide-react';

type PasserelleId = 'stripe' | 'paypal' | 'paystack' | 'flutterwave' | 'razorpay';

const passerelles: Array<{ id: PasserelleId; nom: string; logo: string; description: string }> = [
  { id: 'stripe',      nom: 'Carte bancaire', logo: '💳', description: 'Visa, Mastercard, Apple Pay, Google Pay' },
  { id: 'paypal',      nom: 'PayPal',         logo: '🔵', description: 'Paiement international sécurisé' },
  { id: 'paystack',    nom: 'Paystack',       logo: '🌍', description: 'Afrique — Nigeria, Ghana, Kenya, SA' },
  { id: 'flutterwave', nom: 'Flutterwave',    logo: '🌊', description: 'Afrique & diaspora' },
  { id: 'razorpay',    nom: 'Razorpay',       logo: '⚡', description: 'Inde & Asie du Sud' },
];

export function EtapePaiement() {
  const [passerelleSelectionnee, setPasserelleSelectionnee] = useState<PasserelleId | null>(null);
  const [codePromoSaisi, setCodePromoSaisi] = useState('');
  const {
    nomMedecin, nomService, prixService, dateSelectionnee, heureSelectionnee,
    medecinId, serviceId, motifConsultation, codePromo,
    definirPasserelle, definirCodePromo, definirRendezVousCreee, allerEtape,
  } = useStoreReservation();

  const { mutate: creerRdv, isPending, isError, error } = useCreerRendezVous();

  const confirmerPaiement = () => {
    if (!passerelleSelectionnee || !medecinId || !serviceId || !dateSelectionnee || !heureSelectionnee) return;

    definirPasserelle(passerelleSelectionnee);
    const dateDebut = `${dateSelectionnee}T${heureSelectionnee}:00`;

    creerRdv({
      medecin_id: medecinId,
      clinique_id: 1,
      service_id: serviceId,
      date_debut: dateDebut,
      motif: motifConsultation || undefined,
      code_promo: codePromo || undefined,
      passerelle_paiement: passerelleSelectionnee,
    }, {
      onSuccess: (rdv) => definirRendezVousCreee(rdv.id),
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
          <span className="font-medium">{nomMedecin}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Service</span>
          <span className="font-medium">{nomService}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Date & heure</span>
          <span className="font-medium">
            {dateSelectionnee && heureSelectionnee
              ? new Date(`${dateSelectionnee}T${heureSelectionnee}`).toLocaleString('fr-FR', {
                  dateStyle: 'long',
                  timeStyle: 'short',
                })
              : '—'}
          </span>
        </div>
        <div className="flex justify-between border-t pt-2 mt-2">
          <span className="font-semibold">Total</span>
          <span className="font-bold text-lg text-primary">{prixService} €</span>
        </div>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Code promo (optionnel)"
          value={codePromoSaisi}
          onChange={(e) => setCodePromoSaisi(e.target.value)}
          className="flex-1 rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-ring placeholder:text-muted-foreground"
        />
        <button
          onClick={() => definirCodePromo(codePromoSaisi)}
          className="rounded-xl border px-4 text-sm font-medium hover:bg-accent transition-colors"
        >
          Appliquer
        </button>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Mode de paiement</label>
        {passerelles.map((p) => (
          <button
            key={p.id}
            onClick={() => setPasserelleSelectionnee(p.id)}
            className={`w-full flex items-center gap-4 p-3.5 rounded-xl border transition-all text-left ${
              passerelleSelectionnee === p.id
                ? 'border-primary bg-primary/5'
                : 'hover:border-primary/50 hover:bg-primary/5'
            }`}
          >
            <span className="text-2xl">{p.logo}</span>
            <div>
              <p className="text-sm font-semibold">{p.nom}</p>
              <p className="text-xs text-muted-foreground">{p.description}</p>
            </div>
            {passerelleSelectionnee === p.id && (
              <div className="ml-auto h-4 w-4 rounded-full bg-primary" />
            )}
          </button>
        ))}
      </div>

      {isError && (
        <Alerte variante="destructif">
          <p className="text-sm">{(error as Error)?.message ?? 'Erreur lors du paiement'}</p>
        </Alerte>
      )}

      <button
        onClick={confirmerPaiement}
        disabled={!passerelleSelectionnee || isPending}
        className="w-full inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isPending ? (
          <><Loader2 className="h-4 w-4 animate-spin" /> Traitement du paiement...</>
        ) : (
          <><Shield className="h-4 w-4" /> Payer {prixService} € en toute sécurité</>
        )}
      </button>

      <p className="text-xs text-center text-muted-foreground">
        🔒 Paiement sécurisé — Données chiffrées — Annulation gratuite jusqu&apos;à 24h avant
      </p>
    </div>
  );
}
