// Indicateur de statut coloré (badge avec point lumineux)
import { cn } from '../utilitaires';

type StatutType = 'actif' | 'inactif' | 'en_attente' | 'erreur' | 'succes' | 'avertissement';

interface PropsIndicateurStatut {
  statut: StatutType;
  libelle?: string;
  pulse?: boolean;
  className?: string;
}

const configStatuts: Record<StatutType, { couleur: string; texte: string }> = {
  actif:         { couleur: 'bg-green-500',  texte: 'Actif' },
  inactif:       { couleur: 'bg-gray-400',   texte: 'Inactif' },
  en_attente:    { couleur: 'bg-yellow-500', texte: 'En attente' },
  erreur:        { couleur: 'bg-red-500',    texte: 'Erreur' },
  succes:        { couleur: 'bg-green-500',  texte: 'Succès' },
  avertissement: { couleur: 'bg-orange-500', texte: 'Avertissement' },
};

export function IndicateurStatut({ statut, libelle, pulse = false, className }: PropsIndicateurStatut) {
  const config = configStatuts[statut];
  return (
    <span className={cn('inline-flex items-center gap-1.5', className)}>
      <span className="relative flex h-2 w-2">
        {pulse && (
          <span
            className={cn(
              'animate-ping absolute inline-flex h-full w-full rounded-full opacity-75',
              config.couleur,
            )}
          />
        )}
        <span className={cn('relative inline-flex rounded-full h-2 w-2', config.couleur)} />
      </span>
      <span className="text-xs font-medium">{libelle ?? config.texte}</span>
    </span>
  );
}
