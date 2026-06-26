import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Connexion | Clinique N Admin',
};

/** Layout des pages d'authentification */
export default function LayoutAuthentification({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="w-full max-w-md">
        {/* Logo Clinique N */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white text-xl font-bold">
            🏥
          </div>
          <h1 className="text-2xl font-bold text-foreground">Clinique N</h1>
          <p className="text-sm text-muted-foreground mt-1">Espace Administrateur</p>
        </div>
        {children}
      </div>
    </main>
  );
}
