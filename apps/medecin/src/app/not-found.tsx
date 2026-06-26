import Link from 'next/link';
import { Bouton } from '@clinique-n/ui';
import { Home } from 'lucide-react';

export default function PageIntrouvable() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-4">
      <div className="text-8xl font-bold text-muted-foreground/20">404</div>
      <div className="text-center">
        <h1 className="text-2xl font-bold">Page introuvable</h1>
        <p className="text-muted-foreground">Cette page n&apos;existe pas dans votre espace médecin.</p>
      </div>
      <Link href="/agenda"><Bouton><Home className="h-4 w-4" /> Retour à l&apos;agenda</Bouton></Link>
    </div>
  );
}
