import { Chargement } from '@clinique-n/ui';

export default function ChargementGlobal() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Chargement taille="grand" texte="Chargement de votre espace médecin..." />
    </div>
  );
}
