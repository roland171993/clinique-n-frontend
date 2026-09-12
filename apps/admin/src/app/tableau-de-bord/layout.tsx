import type { Metadata } from 'next';
import BarreNavigationLaterale from '@/composants/navigation/barre-laterale';
import EnTeteTableauDeBord from '@/composants/navigation/en-tete';

export const metadata: Metadata = {
  title: 'Tableau de bord | Clinique N Admin',
};

/** Layout du tableau de bord avec navigation latérale */
export default function LayoutTableauDeBord({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Barre de navigation latérale */}
      <BarreNavigationLaterale />

      {/* Contenu principal */}
      <div className="flex flex-1 flex-col">
        <EnTeteTableauDeBord />
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
