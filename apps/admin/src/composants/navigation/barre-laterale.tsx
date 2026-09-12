'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Users, Calendar, Stethoscope,
  Building2, Receipt, Settings, Activity, Newspaper, HelpCircle, Tag, ShoppingBag,
} from 'lucide-react';
import { cn } from '@clinique-n/ui';

/** Éléments de navigation du menu latéral */
const elementsNavigation = [
  { libelle: 'Tableau de bord', href: '/tableau-de-bord', icone: LayoutDashboard },
  { libelle: 'Patients', href: '/tableau-de-bord/patients', icone: Users },
  { libelle: 'Médecins', href: '/tableau-de-bord/medecins', icone: Stethoscope },
  { libelle: 'Cliniques', href: '/tableau-de-bord/cliniques', icone: Building2 },
  { libelle: 'Produits', href: '/tableau-de-bord/produits', icone: ShoppingBag },
  { libelle: 'Rendez-vous', href: '/tableau-de-bord/rendez-vous', icone: Calendar },
  { libelle: 'Facturation', href: '/tableau-de-bord/facturation', icone: Receipt },
  { libelle: 'Blog', href: '/tableau-de-bord/blog', icone: Newspaper },
  { libelle: 'FAQ', href: '/tableau-de-bord/faq', icone: HelpCircle },
  { libelle: 'Promotions', href: '/tableau-de-bord/promotions', icone: Tag },
  { libelle: 'Paramètres', href: '/tableau-de-bord/parametres', icone: Settings },
];

/** Barre de navigation latérale du dashboard admin */
export default function BarreNavigationLaterale() {
  const cheminActuel = usePathname();

  return (
    <aside className="flex h-screen w-64 flex-col border-r bg-card">
      {/* Logo et titre */}
      <div className="flex h-16 items-center gap-3 border-b px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">
          🏥
        </div>
        <div>
          <p className="text-sm font-semibold">Clinique N</p>
          <p className="text-xs text-muted-foreground">Administration</p>
        </div>
      </div>

      {/* Liens de navigation */}
      <nav className="flex-1 overflow-auto py-4 px-3">
        <ul className="space-y-1">
          {elementsNavigation.map((element) => {
            const estActif = cheminActuel === element.href
              || (element.href !== '/tableau-de-bord' && cheminActuel.startsWith(element.href));
            return (
              <li key={element.href}>
                <Link
                  href={element.href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    estActif
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                  )}
                >
                  <element.icone className="h-4 w-4" />
                  {element.libelle}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Indicateur statut API */}
        <div className="mt-6 rounded-lg border bg-background p-3">
          <div className="flex items-center gap-2">
            <Activity className="h-3 w-3 text-green-500" />
            <p className="text-xs text-muted-foreground">API Python</p>
            <span className="ml-auto text-xs text-green-600 font-medium">En ligne</span>
          </div>
        </div>
      </nav>
    </aside>
  );
}
