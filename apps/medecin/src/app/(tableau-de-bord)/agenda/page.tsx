'use client';
import { useState } from 'react';
import { StatistiqueCarte, Carte, ContenuCarte, EnteteCarte, TitreCarte } from '@clinique-n/ui';
import { Calendar, Clock, Users, TrendingUp } from 'lucide-react';
import { ListeRdvDuJour } from '@/composants/agenda/liste-rdv-du-jour';
import { FormulaireConsultation } from '@/composants/consultation/formulaire-consultation';

export default function PageAgenda() {
  const [dateSelectionnee, setDateSelectionnee] = useState(
    new Date().toISOString().split('T')[0] ?? '',
  );
  const [rdvConsultationId, setRdvConsultationId] = useState<number | null>(null);

  if (rdvConsultationId) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setRdvConsultationId(null)}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            ← Retour à l&apos;agenda
          </button>
          <h1 className="text-xl font-bold">Nouvelle consultation — RDV #{rdvConsultationId}</h1>
        </div>
        <FormulaireConsultation
          rendezVousId={rdvConsultationId}
          onSucces={() => setRdvConsultationId(null)}
          onAnnuler={() => setRdvConsultationId(null)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Mon Agenda</h1>
        <p className="text-muted-foreground">Rendez-vous et consultations du jour</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatistiqueCarte
          titre="Aujourd'hui"
          valeur="8 RDV"
          description="dont 2 en attente"
          icone={Calendar}
        />
        <StatistiqueCarte
          titre="Prochain RDV"
          valeur="14h30"
          description="dans 45 min"
          icone={Clock}
        />
        <StatistiqueCarte
          titre="Cette semaine"
          valeur="34"
          description="5 nouveaux"
          icone={Users}
          tendance="hausse"
          pourcentageChangement={10}
        />
        <StatistiqueCarte
          titre="Ce mois"
          valeur="12 450 €"
          description="revenus nets"
          icone={TrendingUp}
          tendance="hausse"
          pourcentageChangement={7}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border bg-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Planning</h3>
            <input
              type="date"
              value={dateSelectionnee}
              onChange={(e) => setDateSelectionnee(e.target.value)}
              className="rounded-lg border border-input bg-background px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
          <div className="h-48 flex items-center justify-center text-muted-foreground text-sm border-2 border-dashed rounded-lg">
            📅 Calendrier mensuel interactif (react-big-calendar — Sprint suivant)
          </div>
        </div>

        <Carte>
          <EnteteCarte>
            <TitreCarte>
              Rendez-vous du{' '}
              {new Date(dateSelectionnee + 'T00:00:00').toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'long',
              })}
            </TitreCarte>
          </EnteteCarte>
          <ContenuCarte>
            <ListeRdvDuJour
              date={dateSelectionnee}
              onOuvrirConsultation={setRdvConsultationId}
            />
          </ContenuCarte>
        </Carte>
      </div>
    </div>
  );
}
