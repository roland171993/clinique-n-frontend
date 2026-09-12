'use client';
import { useState } from 'react';
import { Search } from 'lucide-react';
import { GrilleMedecins } from '@/composants/medecins/grille-medecins';

export default function PageMedecins() {
  const [specialiteSaisie, setSpecialiteSaisie] = useState('');
  const [specialite, setSpecialite] = useState('');

  return (
    <div className="min-h-screen bg-background">
      {/* En-tête de recherche */}
      <div className="bg-primary/5 border-b py-8">
        <div className="container space-y-4">
          <div>
            <h1 className="text-3xl font-bold">Trouver un médecin</h1>
            <p className="text-muted-foreground mt-1">Recherchez parmi nos médecins certifiés disponibles près de chez vous</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="flex flex-1 items-center min-w-56 rounded-xl border bg-background px-4 gap-2 shadow-sm">
              <Search className="h-4 w-4 text-muted-foreground shrink-0" />
              <input
                type="search"
                placeholder="Spécialité (ex: Médecine générale)..."
                value={specialiteSaisie}
                onChange={(e) => setSpecialiteSaisie(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') setSpecialite(specialiteSaisie); }}
                className="flex-1 py-3 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
            <button
              onClick={() => setSpecialite(specialiteSaisie)}
              className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Rechercher
            </button>
          </div>
        </div>
      </div>

      {/* Résultats */}
      <div className="container py-8">
        <GrilleMedecins specialite={specialite} />
      </div>
    </div>
  );
}
