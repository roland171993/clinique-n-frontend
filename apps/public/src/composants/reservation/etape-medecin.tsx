'use client';
// Étape 1 — Sélection du médecin
import { useState } from 'react';
import { useRechercheMedecins } from '@/hooks/use-recherche-medecins';
import { useStoreReservation } from '@/store/reservation';
import { Chargement } from '@clinique-n/ui';
import { Search, Star } from 'lucide-react';

export function EtapeSelectionMedecin() {
  const [requete, setRequete] = useState('');
  const [ville, setVille] = useState('');
  const { definirMedecin } = useStoreReservation();
  const { data, isLoading } = useRechercheMedecins({ recherche: requete || undefined, ville: ville || undefined });

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold">Choisissez un médecin</h2>
        <p className="text-sm text-muted-foreground">Recherchez par nom, spécialité ou ville</p>
      </div>

      <div className="flex gap-3">
        <div className="flex flex-1 items-center rounded-xl border bg-background px-4 gap-2">
          <Search className="h-4 w-4 text-muted-foreground shrink-0" />
          <input
            type="search"
            placeholder="Spécialité ou nom..."
            value={requete}
            onChange={(e) => setRequete(e.target.value)}
            className="flex-1 py-2.5 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <input
          type="text"
          placeholder="Ville..."
          value={ville}
          onChange={(e) => setVille(e.target.value)}
          className="rounded-xl border bg-background px-4 py-2.5 text-sm outline-none placeholder:text-muted-foreground focus:ring-1 focus:ring-ring w-36"
        />
      </div>

      {isLoading ? (
        <Chargement texte="Recherche en cours..." />
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
          {data?.donnees.length ? (
            data.donnees.map((medecin) => (
              <button
                key={medecin.id}
                onClick={() => definirMedecin(medecin.id, `Dr. ${medecin.prenom} ${medecin.nom}`)}
                className="w-full flex items-center gap-4 p-4 rounded-xl border hover:border-primary hover:bg-primary/5 transition-all text-left group"
              >
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl shrink-0">👨‍⚕️</div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold group-hover:text-primary transition-colors">
                    Dr. {medecin.prenom} {medecin.nom}
                  </p>
                  <p className="text-sm text-primary">{medecin.specialite}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-medium">{medecin.note_moyenne.toFixed(1)}</span>
                    <span className="text-xs text-muted-foreground">({medecin.nombre_avis} avis)</span>
                  </div>
                </div>
                <span className="text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">Sélectionner →</span>
              </button>
            ))
          ) : (
            [1, 2, 3].map((i) => (
              <button
                key={i}
                onClick={() => definirMedecin(i, `Dr. Exemple ${i}`)}
                className="w-full flex items-center gap-4 p-4 rounded-xl border hover:border-primary hover:bg-primary/5 transition-all text-left group"
              >
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl">👨‍⚕️</div>
                <div>
                  <p className="font-semibold">Dr. Exemple {i}</p>
                  <p className="text-sm text-primary">Médecin généraliste</p>
                </div>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
