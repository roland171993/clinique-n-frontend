import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utilitaires';

const variantesBadge = cva(
  'inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring',
  {
    variants: {
      variante: {
        defaut: 'border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80',
        secondaire: 'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80',
        destructif: 'border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80',
        contour: 'text-foreground',
        succes: 'border-transparent bg-green-500 text-white hover:bg-green-600',
        avertissement: 'border-transparent bg-yellow-500 text-white hover:bg-yellow-600',
        info: 'border-transparent bg-blue-500 text-white hover:bg-blue-600',
      },
    },
    defaultVariants: { variante: 'defaut' },
  },
);

export interface PropsBadge
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof variantesBadge> {
  children?: React.ReactNode;
}

function Badge({ className, variante, ...props }: PropsBadge) {
  return <div className={cn(variantesBadge({ variante }), className)} {...props} />;
}

export { Badge, variantesBadge };
