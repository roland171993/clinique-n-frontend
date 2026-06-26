import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Star, Clock, Phone } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Nos Cliniques | Clinique N',
  description: 'Trouvez une clinique Clinique N près de chez vous. Consultez les horaires et prenez rendez-vous.',
};

export default function PageCliniques() {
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

        {/* Filtre ville */}
        <div className="flex gap-3">
          <div className="flex items-center rounded-xl border bg-background px-4 gap-2 flex-1 max-w-sm">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <input type="text" placeholder="Filtrer par ville..." className="flex-1 py-2.5 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
          </div>
        </div>

        {/* Grille cliniques */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="rounded-2xl border bg-card overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-40 bg-primary/10 flex items-center justify-center text-5xl">🏥</div>
              <div className="p-5 space-y-3">
                <div>
                  <h3 className="font-semibold">Clinique {i % 2 === 0 ? 'Saint-Michel' : 'Les Oliviers'} #{i + 1}</h3>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-medium">4.{7 + (i % 3)}</span>
                    <span className="text-xs text-muted-foreground">({80 + i * 12} avis)</span>
                  </div>
                </div>
                <div className="space-y-1.5 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 shrink-0" /> {i % 2 === 0 ? 'Paris 15ème' : 'Lyon 3ème'}, France</p>
                  <p className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 shrink-0" /> Lun–Ven : 8h–19h · Sam : 9h–13h</p>
                  <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 shrink-0" /> +33 1 {40 + i} 00 00 00</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['Cardiologie', 'Généraliste', 'Pédiatrie'].slice(0, 2 + (i % 2)).map((spec) => (
                    <span key={spec} className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">{spec}</span>
                  ))}
                </div>
                <Link href={`/medecins?clinique_id=${i + 1}`} className="block">
                  <button className="w-full inline-flex h-9 items-center justify-center rounded-lg bg-primary text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
                    Voir les médecins
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
