import * as React from 'react';
import { cn } from '../utilitaires';

export interface PropsChampSaisie extends React.InputHTMLAttributes<HTMLInputElement> {
  etiquette?: string;
  messageErreur?: string;
  messageAide?: string;
}

const ChampSaisie = React.forwardRef<HTMLInputElement, PropsChampSaisie>(
  ({ className, type, etiquette, messageErreur, messageAide, id, ...props }, ref) => {
    const identifiantChamp = id ?? etiquette?.toLowerCase().replace(/\s+/g, '-');
    return (
      <div className="flex flex-col gap-1.5">
        {etiquette && (
          <label htmlFor={identifiantChamp} className="text-sm font-medium text-foreground">
            {etiquette}
          </label>
        )}
        <input
          type={type}
          id={identifiantChamp}
          className={cn(
            'flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
            messageErreur && 'border-destructive focus-visible:ring-destructive',
            className,
          )}
          ref={ref}
          aria-describedby={messageErreur ? `${identifiantChamp}-erreur` : undefined}
          {...props}
        />
        {messageErreur && (
          <p id={`${identifiantChamp}-erreur`} className="text-xs text-destructive">{messageErreur}</p>
        )}
        {messageAide && !messageErreur && (
          <p className="text-xs text-muted-foreground">{messageAide}</p>
        )}
      </div>
    );
  },
);
ChampSaisie.displayName = 'ChampSaisie';

export { ChampSaisie };
