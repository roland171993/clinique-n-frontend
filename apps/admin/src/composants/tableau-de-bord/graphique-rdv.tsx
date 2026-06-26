'use client';
// Graphique des rendez-vous par jour — Recharts
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Carte, ContenuCarte, EnteteCarte, TitreCarte } from '@clinique-n/ui';

const donneesSimulees = [
  { jour: 'Lun', confirmes: 12, en_attente: 3, annules: 1 },
  { jour: 'Mar', confirmes: 18, en_attente: 5, annules: 2 },
  { jour: 'Mer', confirmes: 15, en_attente: 4, annules: 0 },
  { jour: 'Jeu', confirmes: 22, en_attente: 6, annules: 3 },
  { jour: 'Ven', confirmes: 19, en_attente: 2, annules: 1 },
  { jour: 'Sam', confirmes: 8,  en_attente: 1, annules: 0 },
  { jour: 'Dim', confirmes: 4,  en_attente: 0, annules: 0 },
];

export function GraphiqueRendezVous() {
  return (
    <Carte>
      <EnteteCarte>
        <TitreCarte>Rendez-vous — 7 derniers jours</TitreCarte>
      </EnteteCarte>
      <ContenuCarte>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={donneesSimulees} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis dataKey="jour" className="text-xs fill-muted-foreground" />
            <YAxis className="text-xs fill-muted-foreground" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
              labelStyle={{ color: 'hsl(var(--foreground))', fontWeight: 600 }}
            />
            <Legend />
            <Bar dataKey="confirmes" name="Confirmés" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            <Bar dataKey="en_attente" name="En attente" fill="hsl(48 96% 53%)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="annules" name="Annulés" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ContenuCarte>
    </Carte>
  );
}
