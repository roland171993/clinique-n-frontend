'use client';
// Étape 1 — Sélection du médecin (GET /medecins — données réelles, pas de nom côté API)
import { useState } from 'react';
import { useRechercheMedecins } from '@/hooks/use-recherche-medecins';
import { useStoreReservation } from '@/store/reservation';
import { Chargement, Alerte } from '@clinique-n/ui';
import { Search, Star, Award } from 'lucide-react';

export function EtapeSelectionMedecin() {
  const [specialite, setSpecialite] = useState('');
  const { definirMedecin } = useStoreReservation();
  const { data, isLoading, isError } = useRechercheMedecins(
    specialite ? { specialite, per_page: 20 } : { per_page: 20 },
  );

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold">Choisissez un médecin</h2>
        <p className="text-sm text-muted-foreground">Recherchez par spécialité</p>
      </div>

      <div className="flex gap-3">
        <div className="flex flex-1 items-center rounded-xl border bg-background px-4 gap-2">
          <Search className="h-4 w-4 text-muted-foreground shrink-0" />
          <input
            type="search"
            placeholder="Spécialité..."
            value={specialite}
            onChange={(e) => setSpecialite(e.target.value)}
            className="flex-1 py-2.5 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
      </div>

      {isLoading ? (
        <Chargement texte="Recherche en cours..." />
      ) : isError ? (
        <Alerte variante="destructif"><p>Impossible de charger les médecins. Veuillez réessayer.</p></Alerte>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
          {data?.data.length ? (
            data.data.map((medecin) => (
              <button
                key={medecin.id}
                onClick={() => definirMedecin(
                  medecin.id,
                  medecin.id_clinique,
                  `Médecin #${medecin.id_utilisateur}${medecin.specialite ? ` — ${medecin.specialite}` : ''}`,
                  Number(medecin.honoraires_consultation),
                )}
                disabled={!medecin.est_disponible}
                className="w-full flex items-center gap-4 p-4 rounded-xl border hover:border-primary hover:bg-primary/5 transition-all text-left group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl shrink-0">👨‍⚕️</div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold group-hover:text-primary transition-colors">
                    Médecin #{medecin.id_utilisateur}
                  </p>
                  <p className="text-sm text-primary">{medecin.specialite ?? 'Spécialité non renseignée'}</p>
                  <div className="flex items-center gap-3 mt-0.5">
                    {typeof medecin.note_moyenne === 'number' ? (
                      <span className="flex items-center gap-1 text-xs font-medium">
                        <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" /> {medecin.note_moyenne.toFixed(1)}
                      </span>
                    ) : (
                      <span className="text-xs text-muted-foreground">Pas encore noté</span>
                    )}
                    {medecin.qualification && (
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Award className="h-3 w-3" /> {medecin.annees_experience} an(s)
                      </span>
                    )}
                    <span className="text-xs text-muted-foreground">
                      {Number(medecin.honoraires_consultation).toLocaleString('fr-FR')} FCFA
                    </span>
                  </div>
                  {!medecin.est_disponible && (
                    <span className="text-xs text-destructive">Indisponible actuellement</span>
                  )}
                </div>
                <span className="text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">Sélectionner →</span>
              </button>
            ))
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <p className="font-medium">Aucun médecin trouvé</p>
              <p className="text-sm mt-1">Essayez une autre spécialité</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
