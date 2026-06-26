import type { Metadata } from 'next';
import Link from 'next/link';
import { Search, SlidersHorizontal, Star, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Trouver un Médecin | Clinique N',
  description: 'Recherchez un médecin par spécialité ou ville. Consultez les avis et prenez RDV en ligne.',
};

export default function PageMedecins() {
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
              <input type="search" placeholder="Spécialité ou nom du médecin..." className="flex-1 py-3 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
            </div>
            <div className="flex items-center rounded-xl border bg-background px-4 gap-2 min-w-40 shadow-sm">
              <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
              <input type="text" placeholder="Ville..." className="flex-1 py-3 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
            </div>
            <button className="inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium hover:bg-accent transition-colors">
              <SlidersHorizontal className="h-4 w-4" /> Filtres
            </button>
            <button className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
              Rechercher
            </button>
          </div>
        </div>
      </div>

      {/* Résultats */}
      <div className="container py-8">
        <p className="text-sm text-muted-foreground mb-6">42 médecins disponibles</p>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <Link key={i} href={`/medecins/${i + 1}`} className="rounded-2xl border bg-card p-5 hover:shadow-lg transition-all hover:border-primary/30 cursor-pointer block">
              <div className="flex items-start gap-4">
                <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl shrink-0">
                  👨‍⚕️
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold">Dr. Exemple {i + 1}</h3>
                  <p className="text-sm text-primary font-medium">Médecin généraliste</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-medium">4.8</span>
                    <span className="text-xs text-muted-foreground">(127 avis)</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> Paris, France
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between pt-3 border-t">
                <span className="text-xs text-green-600 font-medium">✓ Disponible aujourd&apos;hui</span>
                <span className="inline-flex items-center justify-center rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground">
                  Réserver
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
