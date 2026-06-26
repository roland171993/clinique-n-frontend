'use client';
// Graphique des revenus mensuels — Recharts
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { Carte, ContenuCarte, EnteteCarte, TitreCarte } from '@clinique-n/ui';

const donneesSimulees = [
  { mois: 'Jan', revenus: 32400, commissions: 4860 },
  { mois: 'Fév', revenus: 28900, commissions: 4335 },
  { mois: 'Mar', revenus: 35200, commissions: 5280 },
  { mois: 'Avr', revenus: 41800, commissions: 6270 },
  { mois: 'Mai', revenus: 38600, commissions: 5790 },
  { mois: 'Jun', revenus: 48290, commissions: 7243 },
];

function formaterMontant(valeur: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(valeur);
}

export function GraphiqueRevenus() {
  return (
    <Carte>
      <EnteteCarte>
        <TitreCarte>Revenus — 6 derniers mois</TitreCarte>
      </EnteteCarte>
      <ContenuCarte>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={donneesSimulees} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
            <defs>
              <linearGradient id="degradeRevenus" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis dataKey="mois" className="text-xs fill-muted-foreground" />
            <YAxis
              tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k€`}
              className="text-xs fill-muted-foreground"
            />
            <Tooltip
              formatter={(valeur: number, nom: string) => [
                formaterMontant(valeur),
                nom === 'revenus' ? 'Revenus' : 'Commissions',
              ]}
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
            />
            <Area
              type="monotone"
              dataKey="revenus"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              fill="url(#degradeRevenus)"
              name="revenus"
            />
            <Line
              type="monotone"
              dataKey="commissions"
              stroke="hsl(142 76% 36%)"
              strokeWidth={2}
              dot={false}
              name="commissions"
            />
          </AreaChart>
        </ResponsiveContainer>
      </ContenuCarte>
    </Carte>
  );
}
