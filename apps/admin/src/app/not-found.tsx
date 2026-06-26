// Page 404 — App Admin
import Link from 'next/link';
import { Bouton } from '@clinique-n/ui';
import { Search, Home } from 'lucide-react';

export default function PageIntrouvable() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-4">
      <div className="text-8xl font-bold text-muted-foreground/20">404</div>
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold">Page introuvable</h1>
        <p className="text-muted-foreground">
          La page que vous cherchez n&apos;existe pas ou a été déplacée.
        </p>
      </div>
      <div className="flex gap-3">
        <Link href="/tableau-de-bord">
          <Bouton>
            <Home className="h-4 w-4" />
            Tableau de bord
          </Bouton>
        </Link>
        <Link href="/tableau-de-bord/patients">
          <Bouton variante="contour">
            <Search className="h-4 w-4" />
            Rechercher
          </Bouton>
        </Link>
      </div>
    </div>
  );
}
