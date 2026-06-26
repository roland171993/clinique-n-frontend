import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utilitaires';

const variantesAlerte = cva(
  'relative w-full rounded-lg border px-4 py-3 text-sm [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground [&>svg~*]:pl-7',
  {
    variants: {
      variante: {
        defaut: 'bg-background text-foreground',
        destructif: 'border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive',
        succes: 'border-green-500/50 text-green-700 bg-green-50 dark:bg-green-950 dark:text-green-400',
        avertissement: 'border-yellow-500/50 text-yellow-700 bg-yellow-50 dark:bg-yellow-950 dark:text-yellow-400',
        info: 'border-blue-500/50 text-blue-700 bg-blue-50 dark:bg-blue-950 dark:text-blue-400',
      },
    },
    defaultVariants: { variante: 'defaut' },
  },
);

export interface PropsAlerte
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof variantesAlerte> {}

const Alerte = React.forwardRef<HTMLDivElement, PropsAlerte>(
  ({ className, variante, ...props }, ref) => (
    <div ref={ref} role="alert" className={cn(variantesAlerte({ variante }), className)} {...props} />
  ),
);
Alerte.displayName = 'Alerte';

export { Alerte };
