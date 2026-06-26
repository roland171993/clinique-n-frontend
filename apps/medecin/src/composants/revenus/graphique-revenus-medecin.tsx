'use client';
// Graphique des revenus du médecin — Recharts
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { Carte, ContenuCarte, EnteteCarte, TitreCarte, Chargement } from '@clinique-n/ui';
import { useRevenus } from '@/hooks/use-revenus';
import { useState } from 'react';

type PeriodeType = 'semaine' | 'mois' | 'trimestre' | 'annee';

export function GraphiqueRevenusMedecin() {
  const [periode, setPeriode] = useState<PeriodeType>('mois');
  const { data, isLoading } = useRevenus(periode);

  return (
    <Carte>
      <EnteteCarte className="flex flex-row items-center justify-between">
        <TitreCarte>Mes revenus</TitreCarte>
        <select
          value={periode}
          onChange={(e) => setPeriode(e.target.value as PeriodeType)}
          className="text-xs rounded-lg border border-input bg-background px-2 py-1 focus:outline-none"
        >
          <option value="semaine">7 jours</option>
          <option value="mois">30 jours</option>
          <option value="trimestre">3 mois</option>
          <option value="annee">12 mois</option>
        </select>
      </EnteteCarte>
      <ContenuCarte>
        {isLoading ? (
          <div className="h-56 flex items-center justify-center">
            <Chargement />
          </div>
        ) : (
          <>
            <div className="mb-4 flex gap-6">
              <div>
                <p className="text-xs text-muted-foreground">Total période</p>
                <p className="text-2xl font-bold">{(data?.total ?? 0).toLocaleString('fr-FR')} €</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Commissions</p>
                <p className="text-lg font-semibold text-muted-foreground">
                  - {(data?.commissions ?? 0).toLocaleString('fr-FR')} €
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Net</p>
                <p className="text-lg font-semibold text-green-600">
                  {((data?.total ?? 0) - (data?.commissions ?? 0)).toLocaleString('fr-FR')} €
                </p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart
                data={data?.periodes ?? []}
                margin={{ top: 5, right: 5, left: -20, bottom: 5 }}
              >
                <defs>
                  <linearGradient id="degradeRevenusMedecin" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="hsl(142 76% 36%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(142 76% 36%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis
                  dataKey="date"
                  className="text-xs fill-muted-foreground"
                  tickFormatter={(v: string) => v.slice(5)}
                />
                <YAxis
                  className="text-xs fill-muted-foreground"
                  tickFormatter={(v: number) => `${v}€`}
                />
                <Tooltip
                  formatter={(v: number) => [`${v} €`, 'Revenus']}
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="montant"
                  stroke="hsl(142 76% 36%)"
                  strokeWidth={2}
                  fill="url(#degradeRevenusMedecin)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </>
        )}
      </ContenuCarte>
    </Carte>
  );
}
