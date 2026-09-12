import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Users, Calendar, FileText, TrendingUp } from 'lucide-react';
import { Chargement, StatistiqueCarte } from '@clinique-n/ui';
import { GraphiqueRendezVous } from '@/composants/tableau-de-bord/graphique-rdv';
import { GraphiqueRevenus } from '@/composants/tableau-de-bord/graphique-revenus';

export const metadata: Metadata = { title: 'Tableau de bord | Clinique N Admin' };

export default function PageTableauDeBord() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Tableau de bord</h1>
        <p className="text-muted-foreground">Vue d&apos;ensemble de la plateforme Clinique N</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatistiqueCarte
          titre="Total Patients"
          valeur="2 847"
          description="vs mois dernier"
          icone={Users}
          tendance="hausse"
          pourcentageChangement={12}
        />
        <StatistiqueCarte
          titre="Rendez-vous ce mois"
          valeur="384"
          description="planifiés"
          icone={Calendar}
          tendance="hausse"
          pourcentageChangement={8}
        />
        <StatistiqueCarte
          titre="Factures émises"
          valeur="156"
          description="total mensuel"
          icone={FileText}
          tendance="stable"
          pourcentageChangement={0}
        />
        <StatistiqueCarte
          titre="Revenus du mois"
          valeur="48 290 €"
          description="commissions incluses"
          icone={TrendingUp}
          tendance="hausse"
          pourcentageChangement={15}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Suspense fallback={<Chargement texte="Chargement..." />}>
          <GraphiqueRendezVous />
        </Suspense>
        <Suspense fallback={<Chargement texte="Chargement..." />}>
          <GraphiqueRevenus />
        </Suspense>
      </div>
    </div>
  );
}
