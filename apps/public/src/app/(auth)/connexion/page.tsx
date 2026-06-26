import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Connexion | Clinique N',
  description: 'Connectez-vous à votre espace patient Clinique N',
};

export default function PageConnexion() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="text-2xl font-bold text-primary">🏥 Clinique N</Link>
          <p className="text-sm text-muted-foreground mt-2">Espace Patient</p>
        </div>
        <div className="rounded-2xl border bg-card p-8 shadow-sm space-y-6">
          <div>
            <h1 className="text-xl font-semibold">Connexion</h1>
            <p className="text-sm text-muted-foreground">Accédez à vos rendez-vous et dossiers médicaux</p>
          </div>
          <form className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Adresse e-mail</label>
              <input type="email" placeholder="votre@email.com" className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Mot de passe</label>
                <Link href="/mot-de-passe-oublie" className="text-xs text-primary hover:underline">Mot de passe oublié ?</Link>
              </div>
              <input type="password" placeholder="Votre mot de passe" className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
            </div>
            <button type="submit" className="inline-flex h-9 w-full items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors">
              Se connecter
            </button>
          </form>
          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">ou continuer avec</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button className="inline-flex h-9 items-center justify-center rounded-lg border px-4 text-sm font-medium hover:bg-accent transition-colors gap-2">🔵 Google</button>
            <button className="inline-flex h-9 items-center justify-center rounded-lg border px-4 text-sm font-medium hover:bg-accent transition-colors gap-2">🔷 Facebook</button>
          </div>
          <p className="text-center text-sm">
            <span className="text-muted-foreground">Pas encore de compte ? </span>
            <Link href="/inscription" className="text-primary hover:underline font-medium">S&apos;inscrire</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
