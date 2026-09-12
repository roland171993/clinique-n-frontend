'use client';
// Étape 3 — Sélection du créneau horaire (GET /medecins/{id}/creneaux — données réelles)
import { useState } from 'react';
import { useStoreReservation } from '@/store/reservation';
import { useCreneauxDisponibles } from '@/hooks/use-creneaux';
import { Chargement, Alerte } from '@clinique-n/ui';
import { ChevronLeft } from 'lucide-react';

function dateDuJour(): string {
  return new Date().toISOString().split('T')[0] ?? '';
}

export function EtapeSelectionCreneau() {
  const [dateChoisie, setDateChoisie] = useState(dateDuJour());
  const [creneauSelectionne, setCreneauSelectionne] = useState<string | null>(null);
  const {
    medecinId, nomService, prixService, definirCreneau, definirMotif,
    motifConsultation, allerEtape,
  } = useStoreReservation();

  const { data, isLoading, isError } = useCreneauxDisponibles(medecinId, dateChoisie);

  const confirmerCreneau = () => {
    if (creneauSelectionne) {
      definirCreneau(creneauSelectionne);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <button
          onClick={() => allerEtape('selection-service')}
          className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 mb-3"
        >
          <ChevronLeft className="h-3.5 w-3.5" /> Changer de service
        </button>
        <h2 className="text-xl font-semibold">Choisissez un créneau</h2>
        {nomService && (
          <p className="text-sm text-muted-foreground">
            {nomService}{prixService != null && ` — ${prixService.toLocaleString('fr-FR')} FCFA`}
          </p>
        )}
      </div>

      <div>
        <label className="text-sm font-medium block mb-2">Date de consultation</label>
        <input
          type="date"
          value={dateChoisie}
          min={dateDuJour()}
          onChange={(e) => { setDateChoisie(e.target.value); setCreneauSelectionne(null); }}
          className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
        />
      </div>

      <div>
        <label className="text-sm font-medium block mb-2">Créneaux disponibles</label>
        {isLoading ? (
          <Chargement texte="Recherche des créneaux..." />
        ) : isError ? (
          <Alerte variante="destructif"><p>Impossible de charger les créneaux. Veuillez réessayer.</p></Alerte>
        ) : !data?.slots.length ? (
          <p className="text-sm text-muted-foreground py-4">Aucun créneau disponible à cette date. Essayez une autre date.</p>
        ) : (
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
            {data.slots.map((creneauISO) => {
              const heure = creneauISO.slice(11, 16);
              return (
                <button
                  key={creneauISO}
                  onClick={() => setCreneauSelectionne(creneauISO)}
                  className={`rounded-lg border py-2 text-sm font-medium transition-all ${
                    creneauSelectionne === creneauISO
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'hover:border-primary hover:bg-primary/5'
                  }`}
                >
                  {heure}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div>
        <label className="text-sm font-medium block mb-1.5">
          Motif de consultation (optionnel)
        </label>
        <input
          type="text"
          placeholder="Ex: Douleurs dorsales..."
          value={motifConsultation}
          onChange={(e) => definirMotif(e.target.value)}
          className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-ring placeholder:text-muted-foreground"
        />
      </div>

      <button
        onClick={confirmerCreneau}
        disabled={!creneauSelectionne}
        className="w-full inline-flex h-10 items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        Continuer vers le paiement →
      </button>
    </div>
  );
}
