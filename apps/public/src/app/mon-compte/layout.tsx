import type { Metadata } from 'next';
import Link from 'next/link';
import { auth } from '@/auth';

export const metadata: Metadata = { title: 'Mon Compte | Clinique N' };

const liensCompte = [
  { href: '/mon-compte', libelle: '👤 Mon profil', exact: true },
  { href: '/mon-compte/rendez-vous', libelle: '📅 Mes rendez-vous' },
  { href: '/mon-compte/consultations', libelle: '📋 Mes consultations' },
  { href: '/mon-compte/factures', libelle: '🧾 Mes factures' },
  { href: '/mon-compte/portefeuille', libelle: '💳 Mon portefeuille' },
  { href: '/mon-compte/parametres', libelle: '⚙️ Paramètres' },
];

/** Initiales à partir du nom complet renvoyé par le backend (`nom`, pas de `prenom` séparé). */
function initiales(nomComplet: string | undefined): string {
  if (!nomComplet) return '?';
  const parties = nomComplet.trim().split(/\s+/);
  return parties.slice(0, 2).map((p) => p[0]?.toUpperCase() ?? '').join('') || '?';
}

export default async function LayoutMonCompte({ children }: { children: React.ReactNode }) {
  const session = await auth();
  // session.utilisateur.{prenom,nom} sont dérivés côté auth.ts en scindant le
  // champ "nom" complet du backend (ex: "Pierre Bernard" → prenom="Pierre", nom="Bernard").
  // On les recompose ici pour afficher le nom complet plutôt que le seul nom de famille.
  const nomComplet = [session?.utilisateur?.prenom, session?.utilisateur?.nom]
    .filter(Boolean)
    .join(' ') || 'Mon compte';
  const estVerifie = !!session?.utilisateur;

  return (
    <div className="min-h-screen bg-background">
      {/* En-tête espace patient */}
      <div className="border-b bg-card py-4">
        <div className="container flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
              {initiales(nomComplet)}
            </div>
            <div>
              <p className="text-sm font-semibold">{nomComplet}</p>
              <p className="text-xs text-muted-foreground">
                Patient {estVerifie ? '· Compte vérifié' : ''}
              </p>
            </div>
          </div>
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            ← Retour à l&apos;accueil
          </Link>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid gap-6 md:grid-cols-4">
          {/* Menu navigation compte */}
          <aside className="md:col-span-1">
            <nav className="space-y-1 rounded-xl border bg-card p-2">
              {liensCompte.map((lien) => (
                <Link
                  key={lien.href}
                  href={lien.href}
                  className="flex items-center rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  {lien.libelle}
                </Link>
              ))}
            </nav>
          </aside>

          {/* Contenu principal */}
          <main className="md:col-span-3">{children}</main>
        </div>
      </div>
    </div>
  );
}
