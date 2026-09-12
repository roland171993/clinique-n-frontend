'use client';
import { useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { useStoreReservation } from '@/store/reservation';
import { useMedecin } from '@/hooks/use-recherche-medecins';
import { EtapeSelectionMedecin } from '@/composants/reservation/etape-medecin';
import { EtapeSelectionService } from '@/composants/reservation/etape-service';
import { EtapeSelectionCreneau } from '@/composants/reservation/etape-creneau';
import { EtapePaiement } from '@/composants/reservation/etape-paiement';
import { EtapeConfirmation } from '@/composants/reservation/etape-confirmation';
import { CheckCircle } from 'lucide-react';

/** Pré-sélectionne le médecin passé en paramètre d'URL (ex: lien "Réserver" depuis /medecins) */
function usePreselectionMedecin() {
  const searchParams = useSearchParams();
  const medecinIdParam = searchParams.get('medecin');
  const idPreselectionne = medecinIdParam ? Number(medecinIdParam) : null;
  const dejaApplique = useRef(false);

  const { data: medecin } = useMedecin(idPreselectionne ?? -1);
  const { definirMedecin } = useStoreReservation();

  useEffect(() => {
    if (medecin && !dejaApplique.current) {
      dejaApplique.current = true;
      definirMedecin(
        medecin.id,
        medecin.id_clinique,
        `Médecin #${medecin.id_utilisateur}${medecin.specialite ? ` — ${medecin.specialite}` : ''}`,
        Number(medecin.honoraires_consultation),
      );
    }
  }, [medecin, definirMedecin]);
}

const etapes = [
  { id: 'selection-medecin',  libelle: 'Médecin' },
  { id: 'selection-service',  libelle: 'Service' },
  { id: 'selection-creneau',  libelle: 'Créneau' },
  { id: 'paiement',           libelle: 'Paiement' },
  { id: 'confirmation',       libelle: 'Confirmation' },
];

export default function PageReservation() {
  usePreselectionMedecin();
  const { etapeActuelle } = useStoreReservation();
  const indexActuel = etapes.findIndex((e) => e.id === etapeActuelle);

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Prendre un rendez-vous</h1>
          <p className="text-muted-foreground mt-1">Réservez en quelques étapes simples</p>
        </div>

        <div className="mb-8">
          <div className="flex items-center">
            {etapes.map((etape, index) => (
              <div key={etape.id} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all ${
                      index < indexActuel
                        ? 'bg-green-500 text-white'
                        : index === indexActuel
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {index < indexActuel ? <CheckCircle className="h-4 w-4" /> : index + 1}
                  </div>
                  <span
                    className={`text-xs mt-1 font-medium hidden sm:block ${
                      index === indexActuel ? 'text-primary' : 'text-muted-foreground'
                    }`}
                  >
                    {etape.libelle}
                  </span>
                </div>
                {index < etapes.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-2 transition-all ${
                      index < indexActuel ? 'bg-green-500' : 'bg-muted'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-6 shadow-sm">
          {etapeActuelle === 'selection-medecin'    && <EtapeSelectionMedecin />}
          {etapeActuelle === 'selection-service'    && <EtapeSelectionService />}
          {(etapeActuelle === 'selection-creneau' || etapeActuelle === 'informations-patient') && (
            <EtapeSelectionCreneau />
          )}
          {etapeActuelle === 'paiement'             && <EtapePaiement />}
          {etapeActuelle === 'confirmation'         && <EtapeConfirmation />}
        </div>
      </div>
    </div>
  );
}
