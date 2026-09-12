import * as React from 'react';
import * as DialoguePrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '../utilitaires';

// NOTE: cast requis — @radix-ui/react-dialog@1.1.2 type ses composants racine
// comme React.FC (React 18), incompatible avec le ReactNode plus strict de React 19
// (utilisé dans ce monorepo). Les composants restent fonctionnellement identiques.
const Dialogue = DialoguePrimitive.Root as unknown as React.FC<
  React.ComponentProps<typeof DialoguePrimitive.Root>
>;
const DialogueDeclencheur = DialoguePrimitive.Trigger as unknown as React.FC<
  React.ComponentProps<typeof DialoguePrimitive.Trigger>
>;

const DialogueSuperposition = React.forwardRef<
  React.ElementRef<typeof DialoguePrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialoguePrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialoguePrimitive.Overlay
    ref={ref}
    className={cn('fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0', className)}
    {...props}
  />
));
DialogueSuperposition.displayName = DialoguePrimitive.Overlay.displayName;

const ContenuDialogue = React.forwardRef<
  React.ElementRef<typeof DialoguePrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialoguePrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DialoguePrimitive.Portal>
    <DialogueSuperposition />
    <DialoguePrimitive.Content
      ref={ref}
      className={cn(
        'fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg',
        className,
      )}
      {...props}
    >
      {children}
      <DialoguePrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring disabled:pointer-events-none">
        <X className="h-4 w-4" />
        <span className="sr-only">Fermer</span>
      </DialoguePrimitive.Close>
    </DialoguePrimitive.Content>
  </DialoguePrimitive.Portal>
));
ContenuDialogue.displayName = DialoguePrimitive.Content.displayName;

const DialogueTitre = React.forwardRef<
  React.ElementRef<typeof DialoguePrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialoguePrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialoguePrimitive.Title ref={ref} className={cn('text-lg font-semibold leading-none tracking-tight', className)} {...props} />
));
DialogueTitre.displayName = DialoguePrimitive.Title.displayName;

const DialogueDescription = React.forwardRef<
  React.ElementRef<typeof DialoguePrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialoguePrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialoguePrimitive.Description ref={ref} className={cn('text-sm text-muted-foreground', className)} {...props} />
));
DialogueDescription.displayName = DialoguePrimitive.Description.displayName;

const DialoguePied = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2', className)} {...props} />
  ),
);
DialoguePied.displayName = 'DialoguePied';

export {
  Dialogue, DialogueDeclencheur, ContenuDialogue as DialogueContenu,
  DialogueTitre, DialogueDescription, DialoguePied,
};
