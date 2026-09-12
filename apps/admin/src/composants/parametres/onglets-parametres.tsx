'use client';
// Onglets simples pour la page Paramètres (Langues / Devises / Taxes / Généraux)
import { useState } from 'react';
import { cn } from '@clinique-n/ui';
import { SectionLangues } from './section-langues';
import { SectionDevises } from './section-devises';
import { SectionTaxes } from './section-taxes';
import { SectionGeneraux } from './section-generaux';

const ONGLETS = [
  { cle: 'langues', libelle: 'Langues' },
  { cle: 'devises', libelle: 'Devises' },
  { cle: 'taxes', libelle: 'Taxes' },
  { cle: 'generaux', libelle: 'Paramètres généraux' },
] as const;

type CleOnglet = (typeof ONGLETS)[number]['cle'];

export function OngletsParametres() {
  const [ongletActif, setOngletActif] = useState<CleOnglet>('langues');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-1 border-b">
        {ONGLETS.map((onglet) => (
          <button
            key={onglet.cle}
            type="button"
            onClick={() => setOngletActif(onglet.cle)}
            className={cn(
              'px-4 py-2 text-sm font-medium border-b-2 -mb-px transition-colors',
              ongletActif === onglet.cle
                ? 'border-primary text-foreground'
                : 'border-transparent text-muted-foreground hover:text-foreground',
            )}
          >
            {onglet.libelle}
          </button>
        ))}
      </div>

      {ongletActif === 'langues' && <SectionLangues />}
      {ongletActif === 'devises' && <SectionDevises />}
      {ongletActif === 'taxes' && <SectionTaxes />}
      {ongletActif === 'generaux' && <SectionGeneraux />}
    </div>
  );
}
