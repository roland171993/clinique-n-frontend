import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Inscription | Clinique N',
  description: 'Créez votre compte patient Clinique N gratuitement.',
};

export default function PageInscription() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="text-2xl font-bold text-primary">🏥 Clinique N</Link>
          <p className="text-sm text-muted-foreground mt-2">Créer votre espace patient</p>
        </div>
        <div className="rounded-2xl border bg-card p-8 shadow-sm space-y-5">
          <div>
            <h1 className="text-xl font-semibold">Inscription gratuite</h1>
            <p className="text-sm text-muted-foreground">Gérez vos rendez-vous et votre santé en toute sécurité</p>
          </div>

          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Prénom</label>
                <input type="text" placeholder="Jean" className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Nom</label>
                <input type="text" placeholder="Dupont" className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Adresse e-mail</label>
              <input type="email" placeholder="jean.dupont@email.com" className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Téléphone</label>
              <input type="tel" placeholder="+33 6 00 00 00 00" className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Mot de passe</label>
              <input type="password" placeholder="Minimum 8 caractères" className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Confirmer le mot de passe</label>
              <input type="password" placeholder="Répétez votre mot de passe" className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
            </div>
            <label className="flex items-start gap-2 text-sm cursor-pointer">
              <input type="checkbox" className="mt-0.5 rounded border-input" />
              <span className="text-muted-foreground">
                J&apos;accepte les{' '}
                <Link href="/cgu" className="text-primary hover:underline">conditions d&apos;utilisation</Link>
                {' '}et la{' '}
                <Link href="/confidentialite" className="text-primary hover:underline">politique de confidentialité</Link>
              </span>
            </label>
            <button type="submit" className="inline-flex h-9 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors">
              Créer mon compte
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">ou s&apos;inscrire avec</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button className="inline-flex h-9 items-center justify-center rounded-lg border px-4 text-sm font-medium hover:bg-accent gap-2">🔵 Google</button>
            <button className="inline-flex h-9 items-center justify-center rounded-lg border px-4 text-sm font-medium hover:bg-accent gap-2">🔷 Facebook</button>
          </div>
          <p className="text-center text-sm">
            <span className="text-muted-foreground">Déjà un compte ? </span>
            <Link href="/connexion" className="text-primary hover:underline font-medium">Se connecter</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
