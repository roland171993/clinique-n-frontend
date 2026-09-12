'use client';

import { GraphiqueRevenusMedecin } from '@/composants/revenus/graphique-revenus-medecin';
import { useMesRevenus } from '@/hooks/use-revenus';
import { Chargement, Alerte } from '@clinique-n/ui';

const LIBELLES_STATUT: Record<string, string> = {
  pending: 'En attente',
  paid: 'Payée',
};

export default function PageRevenus() {
  const { data, isLoading, isError } = useMesRevenus({ page: 1, taille_page: 20 });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Mes Revenus</h1>
        <p className="text-muted-foreground">Commissions et historique des paiements</p>
      </div>

      <GraphiqueRevenusMedecin />

      <div className="rounded-xl border bg-card overflow-hidden">
        <div className="px-4 py-3 border-b font-semibold text-sm">
          Détail des commissions par rendez-vous
        </div>
        {isLoading && <Chargement texte="Chargement..." />}
        {isError && (
          <Alerte variante="destructif" className="m-4">
            <p>Erreur de chargement.</p>
          </Alerte>
        )}
        {!isLoading && !isError && (data?.data.length ?? 0) === 0 && (
          <div className="p-6 text-center text-muted-foreground">
            Aucune commission enregistrée pour le moment.
          </div>
        )}
        {!isLoading && (data?.data.length ?? 0) > 0 && (
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-2 font-medium">Rendez-vous</th>
                <th className="px-4 py-2 font-medium">Montant RDV</th>
                <th className="px-4 py-2 font-medium">Taux</th>
                <th className="px-4 py-2 font-medium">Commission</th>
                <th className="px-4 py-2 font-medium">Mon gain</th>
                <th className="px-4 py-2 font-medium">Statut</th>
                <th className="px-4 py-2 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {data?.data.map((gain) => (
                <tr key={gain.id}>
                  <td className="px-4 py-2">#{gain.id_rendez_vous}</td>
                  <td className="px-4 py-2">{gain.montant_rdv}</td>
                  <td className="px-4 py-2">{gain.taux_commission}%</td>
                  <td className="px-4 py-2 text-muted-foreground">- {gain.montant_commission}</td>
                  <td className="px-4 py-2 font-medium text-green-600">{gain.gain_medecin}</td>
                  <td className="px-4 py-2">{LIBELLES_STATUT[gain.statut] ?? gain.statut}</td>
                  <td className="px-4 py-2">{new Date(gain.created_at).toLocaleDateString('fr-FR')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
