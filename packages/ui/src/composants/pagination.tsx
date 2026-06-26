'use client';
// Composant Pagination réutilisable — Design System Clinique N
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../utilitaires';

interface PropsPagination {
  pageActuelle: number;
  nombrePages: number;
  onChangerPage: (page: number) => void;
  className?: string;
}

/** Composant de pagination avec navigation numérotée */
export function Pagination({ pageActuelle, nombrePages, onChangerPage, className }: PropsPagination) {
  const pagesVisibles = Array.from({ length: nombrePages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === nombrePages || (p >= pageActuelle - 1 && p <= pageActuelle + 1),
  );

  if (nombrePages <= 1) return null;

  return (
    <nav role="navigation" aria-label="Pagination" className={cn('flex items-center gap-1', className)}>
      <button
        onClick={() => onChangerPage(pageActuelle - 1)}
        disabled={pageActuelle <= 1}
        aria-label="Page précédente"
        className="flex h-8 w-8 items-center justify-center rounded-lg border text-sm hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {pagesVisibles.map((page, idx) => {
        const precedente = pagesVisibles[idx - 1];
        const afficherEllipsis = precedente !== undefined && page - precedente > 1;
        return (
          <span key={page} className="flex items-center gap-1">
            {afficherEllipsis && (
              <span className="px-1 text-sm text-muted-foreground select-none">…</span>
            )}
            <button
              onClick={() => onChangerPage(page)}
              aria-current={page === pageActuelle ? 'page' : undefined}
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-lg border text-sm font-medium transition-colors',
                page === pageActuelle
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'hover:bg-accent',
              )}
            >
              {page}
            </button>
          </span>
        );
      })}

      <button
        onClick={() => onChangerPage(pageActuelle + 1)}
        disabled={pageActuelle >= nombrePages}
        aria-label="Page suivante"
        className="flex h-8 w-8 items-center justify-center rounded-lg border text-sm hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
