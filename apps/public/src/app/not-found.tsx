import Link from 'next/link';
import { Search } from 'lucide-react';

export default function PageIntrouvable() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-4">
      <div className="text-8xl font-bold text-muted-foreground/20">404</div>
      <div className="text-center">
        <h1 className="text-2xl font-bold">Page introuvable</h1>
        <p className="text-muted-foreground mt-1">Désolé, cette page n&apos;existe pas.</p>
      </div>
      <div className="flex gap-3">
        <Link href="/" className="inline-flex h-9 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90">
          Retour à l&apos;accueil
        </Link>
        <Link href="/medecins" className="inline-flex h-9 items-center gap-2 rounded-md border px-4 text-sm font-medium hover:bg-accent">
          <Search className="h-4 w-4" /> Trouver un médecin
        </Link>
      </div>
    </div>
  );
}
