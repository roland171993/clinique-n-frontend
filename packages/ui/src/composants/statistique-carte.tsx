import { cn } from '../utilitaires';
import { Carte, ContenuCarte, EnteteCarte, TitreCarte } from './carte';
import type { LucideIcon } from 'lucide-react';

interface PropsStatistiqueCarte {
  titre: string;
  valeur: string | number;
  description?: string;
  icone?: LucideIcon;
  tendance?: 'hausse' | 'baisse' | 'stable';
  pourcentageChangement?: number;
  className?: string;
}

/** Carte de statistique pour les tableaux de bord */
export function StatistiqueCarte({
  titre,
  valeur,
  description,
  icone: Icone,
  tendance,
  pourcentageChangement,
  className,
}: PropsStatistiqueCarte) {
  const couleurTendance = {
    hausse: 'text-green-600',
    baisse: 'text-red-600',
    stable: 'text-gray-500',
  };

  return (
    <Carte className={cn('', className)}>
      <EnteteCarte className="flex flex-row items-center justify-between pb-2">
        <TitreCarte className="text-sm font-medium">{titre}</TitreCarte>
        {Icone && <Icone className="h-4 w-4 text-muted-foreground" />}
      </EnteteCarte>
      <ContenuCarte>
        <div className="text-2xl font-bold">{valeur}</div>
        {(description ?? pourcentageChangement !== undefined) && (
          <p className="text-xs text-muted-foreground mt-1">
            {pourcentageChangement !== undefined && tendance && (
              <span className={couleurTendance[tendance]}>
                {tendance === 'hausse' ? '↑' : tendance === 'baisse' ? '↓' : '→'} {Math.abs(pourcentageChangement)}%{' '}
              </span>
            )}
            {description}
          </p>
        )}
      </ContenuCarte>
    </Carte>
  );
}
