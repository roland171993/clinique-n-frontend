'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, Users, ClipboardList, TrendingUp, UserCircle, LogOut, Activity } from 'lucide-react';
import { cn } from '@clinique-n/ui';

const liensNavigation = [
  { href: '/agenda', libelle: 'Agenda', icone: Calendar },
  { href: '/patients', libelle: 'Patients', icone: Users },
  { href: '/consultations', libelle: 'Consultations', icone: ClipboardList },
  { href: '/revenus', libelle: 'Revenus', icone: TrendingUp },
  { href: '/profil', libelle: 'Mon Profil', icone: UserCircle },
];

export default function LayoutMedecin({ children }: { children: React.ReactNode }) {
  const cheminActuel = usePathname();

  return (
    <div className="flex min-h-screen bg-background">
      {/* Barre latérale */}
      <aside className="flex h-screen w-60 flex-col border-r bg-card sticky top-0">
        <div className="flex h-16 items-center gap-3 border-b px-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">
            🩺
          </div>
          <div>
            <p className="text-sm font-semibold">Clinique N</p>
            <p className="text-xs text-muted-foreground">Médecin</p>
          </div>
        </div>

        <nav className="flex-1 py-4 px-3">
          <ul className="space-y-1">
            {liensNavigation.map((lien) => {
              const estActif = cheminActuel.startsWith(lien.href);
              return (
                <li key={lien.href}>
                  <Link
                    href={lien.href}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                      estActif
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                    )}
                  >
                    <lien.icone className="h-4 w-4" />
                    {lien.libelle}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 rounded-lg border bg-background p-3">
            <div className="flex items-center gap-2">
              <Activity className="h-3 w-3 text-green-500" />
              <p className="text-xs text-muted-foreground">API Python</p>
              <span className="ml-auto text-xs text-green-600 font-medium">En ligne</span>
            </div>
          </div>
        </nav>

        {/* Déconnexion */}
        <div className="border-t p-3">
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
            <LogOut className="h-4 w-4" />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* Contenu principal */}
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center border-b bg-card px-6">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
              👨‍⚕️
            </div>
            <div>
              <p className="text-sm font-medium">Dr. Prénom Nom</p>
              <p className="text-xs text-muted-foreground">Médecin Généraliste</p>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
}
