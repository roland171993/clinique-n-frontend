// Indicateur de chargement global — App Admin
import { Chargement } from '@clinique-n/ui';

/** Affiché pendant le chargement des Server Components */
export default function ChargementGlobal() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Chargement taille="grand" texte="Chargement du tableau de bord..." />
    </div>
  );
}
