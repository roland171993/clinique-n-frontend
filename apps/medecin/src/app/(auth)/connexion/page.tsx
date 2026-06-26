import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Connexion | Clinique N Médecin' };

export default function PageConnexion() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-50 to-teal-100 p-4">
      <div className="w-full max-w-md rounded-xl border bg-card p-8 shadow-sm">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white text-xl">
            🩺
          </div>
          <h1 className="text-2xl font-bold">Espace Médecin</h1>
          <p className="text-sm text-muted-foreground mt-1">Clinique N</p>
        </div>
        <form className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Email professionnel</label>
            <input
              type="email"
              placeholder="medecin@clinique-n.com"
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Mot de passe</label>
            <input
              type="password"
              placeholder="Votre mot de passe"
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-9 w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90"
          >
            Se connecter
          </button>
          <p className="text-xs text-center text-muted-foreground">
            Réservé aux médecins et professionnels de santé certifiés
          </p>
        </form>
      </div>
    </main>
  );
}
