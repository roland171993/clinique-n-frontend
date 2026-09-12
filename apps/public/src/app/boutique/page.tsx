'use client';
import { useState } from 'react';
import { Search } from 'lucide-react';
import { GrilleProduits } from '@/composants/boutique/grille-produits';

export default function PageBoutique() {
  const [rechercheSaisie, setRechercheSaisie] = useState('');
  const [recherche, setRecherche] = useState('');

  return (
    <div className="min-h-screen bg-background">
      {/* En-tête de recherche */}
      <div className="bg-primary/5 border-b py-8">
        <div className="container space-y-4">
          <div>
            <h1 className="text-3xl font-bold">Boutique</h1>
            <p className="text-muted-foreground mt-1">Découvrez nos produits de santé et bien-être</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="flex flex-1 items-center min-w-56 rounded-xl border bg-background px-4 gap-2 shadow-sm">
              <Search className="h-4 w-4 text-muted-foreground shrink-0" />
              <input
                type="search"
                placeholder="Rechercher un produit..."
                value={rechercheSaisie}
                onChange={(e) => setRechercheSaisie(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') setRecherche(rechercheSaisie); }}
                className="flex-1 py-3 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
            <button
              onClick={() => setRecherche(rechercheSaisie)}
              className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Rechercher
            </button>
          </div>
        </div>
      </div>

      {/* Résultats */}
      <div className="container py-8">
        <GrilleProduits recherche={recherche} />
      </div>
    </div>
  );
}
