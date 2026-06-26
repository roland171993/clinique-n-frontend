import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utilitaires';

const variantesBouton = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variante: {
        principal: 'bg-primary text-primary-foreground shadow hover:bg-primary/90',
        destructif: 'bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90',
        contour: 'border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground',
        secondaire: 'bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80',
        fantome: 'hover:bg-accent hover:text-accent-foreground',
        lien: 'text-primary underline-offset-4 hover:underline',
      },
      taille: {
        defaut: 'h-9 px-4 py-2',
        petit: 'h-8 rounded-md px-3 text-xs',
        grand: 'h-10 rounded-md px-8',
        icone: 'h-9 w-9',
      },
    },
    defaultVariants: { variante: 'principal', taille: 'defaut' },
  },
);

export interface PropsBouton
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof variantesBouton> {
  asChild?: boolean;
}

const Bouton = React.forwardRef<HTMLButtonElement, PropsBouton>(
  ({ className, variante, taille, asChild = false, ...props }, ref) => {
    const Composant = asChild ? Slot : 'button';
    return <Composant className={cn(variantesBouton({ variante, taille, className }))} ref={ref} {...props} />;
  },
);
Bouton.displayName = 'Bouton';

export { Bouton, variantesBouton };
