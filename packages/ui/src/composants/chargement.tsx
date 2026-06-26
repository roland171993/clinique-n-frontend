import { cn } from '../utilitaires';

interface PropsChargement {
  taille?: 'petit' | 'moyen' | 'grand';
  texte?: string;
  className?: string;
}

/** Indicateur de chargement (spinner) */
export function Chargement({ taille = 'moyen', texte, className }: PropsChargement) {
  const taillesSpinner = {
    petit: 'h-4 w-4 border-2',
    moyen: 'h-8 w-8 border-3',
    grand: 'h-12 w-12 border-4',
  };

  return (
    <div className={cn('flex flex-col items-center justify-center gap-2', className)}>
      <div
        className={cn(
          'animate-spin rounded-full border-primary border-t-transparent',
          taillesSpinner[taille],
        )}
        role="status"
        aria-label={texte ?? 'Chargement en cours...'}
      />
      {texte && <p className="text-sm text-muted-foreground">{texte}</p>}
    </div>
  );
}
