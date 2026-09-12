'use client';
import { useState } from 'react';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { GrilleCliniques } from '@/composants/cliniques/grille-cliniques';

export default function PageCliniques() {
  const [rechercheSaisie, setRechercheSaisie] = useState('');
  const [recherche, setRecherche] = useState('');

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="font-bold text-lg text-primary">🏥 Clinique N</Link>
          <nav className="flex gap-4 text-sm">
            <Link href="/medecins" className="text-muted-foreground hover:text-foreground">Médecins</Link>
            <Link href="/faq" className="text-muted-foreground hover:text-foreground">FAQ</Link>
            <Link href="/connexion" className="text-primary font-medium">Connexion</Link>
          </nav>
        </div>
      </header>

      <div className="container py-8 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Nos Cliniques</h1>
          <p className="text-muted-foreground mt-2">Établissements partenaires disponibles sur la plateforme</p>
        </div>

        {/* Filtre recherche */}
        <div className="flex gap-3">
          <div className="flex items-center rounded-xl border bg-background px-4 gap-2 flex-1 max-w-sm">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Rechercher une clinique..."
              value={rechercheSaisie}
              onChange={(e) => setRechercheSaisie(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') setRecherche(rechercheSaisie); }}
              className="flex-1 py-2.5 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
          <button
            onClick={() => setRecherche(rechercheSaisie)}
            className="rounded-xl border px-4 text-sm font-medium hover:bg-accent transition-colors"
          >
            Rechercher
          </button>
        </div>

        <GrilleCliniques recherche={recherche} />
      </div>
    </div>
  );
}
