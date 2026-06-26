'use client';
// Étape 3 — Sélection du créneau horaire
import { useState } from 'react';
import { useStoreReservation } from '@/store/reservation';
import { ChevronLeft } from 'lucide-react';

const creneauxDisponibles = [
  '08:00','08:30','09:00','09:30','10:00','10:30','11:00',
  '14:00','14:30','15:00','15:30','16:00','16:30','17:00',
];

export function EtapeSelectionCreneau() {
  const [creneauSelectionne, setCreneauSelectionne] = useState<string | null>(null);
  const {
    nomService, prixService, dateSelectionnee, definirCreneau, definirMotif,
    motifConsultation, allerEtape,
  } = useStoreReservation();

  const [dateLocale, setDateLocale] = useState(
    dateSelectionnee ?? new Date().toISOString().split('T')[0] ?? '',
  );

  const confirmerCreneau = () => {
    if (creneauSelectionne && dateLocale) {
      definirCreneau(dateLocale, creneauSelectionne);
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
        <p className="text-sm text-muted-foreground">
          {nomService} — {prixService} €
        </p>
      </div>

      <div>
        <label className="text-sm font-medium block mb-2">Date de consultation</label>
        <input
          type="date"
          value={dateLocale}
          min={new Date().toISOString().split('T')[0]}
          onChange={(e) => { setDateLocale(e.target.value); setCreneauSelectionne(null); }}
          className="rounded-xl border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
        />
      </div>

      <div>
        <label className="text-sm font-medium block mb-2">Créneaux disponibles</label>
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
          {creneauxDisponibles.map((creneau) => (
            <button
              key={creneau}
              onClick={() => setCreneauSelectionne(creneau)}
              className={`rounded-lg border py-2 text-sm font-medium transition-all ${
                creneauSelectionne === creneau
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'hover:border-primary hover:bg-primary/5'
              }`}
            >
              {creneau}
            </button>
          ))}
        </div>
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
