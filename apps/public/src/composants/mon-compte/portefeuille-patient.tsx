'use client';

import { useState } from 'react';
import { useMonPortefeuille, useHistoriquePortefeuille } from '@/hooks/use-portefeuille';
import { Chargement, Alerte, Badge, Pagination } from '@clinique-n/ui';
import { Wallet, ArrowDownCircle, ArrowUpCircle } from 'lucide-react';

export function PortefeuillePatient() {
  const { data: portefeuille, isLoading: chargementSolde, isError: erreurSolde } = useMonPortefeuille();
  const [page, setPage] = useState(1);
  const { data: historique, isLoading: chargementHistorique, isError: erreurHistorique } = useHistoriquePortefeuille({ page, per_page: 10 });

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border bg-card p-6">
        <p className="text-sm text-muted-foreground mb-1">Solde disponible</p>
        {chargementSolde ? (
          <Chargement texte="Chargement du solde..." />
        ) : erreurSolde || !portefeuille ? (
          <Alerte variante="destructif"><p>Impossible de charger votre solde.</p></Alerte>
        ) : (
          <p className="text-4xl font-bold text-primary">
            {Number(portefeuille.solde).toLocaleString('fr-FR', { minimumFractionDigits: 2 })} {portefeuille.devise}
          </p>
        )}
        <p className="text-xs text-muted-foreground mt-2">Crédité automatiquement en cas de remboursement de RDV</p>
      </div>

      <div className="rounded-2xl border bg-card p-6 space-y-4">
        <h2 className="font-semibold">Historique des transactions</h2>

        {chargementHistorique ? (
          <Chargement texte="Chargement de l'historique..." />
        ) : erreurHistorique ? (
          <Alerte variante="destructif"><p>Impossible de charger l&apos;historique.</p></Alerte>
        ) : historique?.data.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground">
            <Wallet className="h-10 w-10 mx-auto mb-3 opacity-30" />
            <p>Aucune transaction pour le moment</p>
          </div>
        ) : (
          <div className="space-y-3">
            {historique?.data.map((tx) => (
              <div key={tx.id} className="rounded-xl border p-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  {tx.type === 'credit' ? (
                    <ArrowDownCircle className="h-8 w-8 text-green-600 shrink-0" />
                  ) : (
                    <ArrowUpCircle className="h-8 w-8 text-destructive shrink-0" />
                  )}
                  <div>
                    <p className="text-sm font-medium">{tx.description ?? (tx.type === 'credit' ? 'Crédit' : 'Débit')}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(tx.created_at).toLocaleDateString('fr-FR', { dateStyle: 'long' })}
                      {tx.reference ? ` · ${tx.reference}` : ''}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <Badge variante={tx.type === 'credit' ? 'succes' : 'destructif'}>
                    {tx.type === 'credit' ? '+' : '-'}{Number(tx.montant).toLocaleString('fr-FR', { minimumFractionDigits: 2 })}
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1">Solde: {Number(tx.solde_apres).toLocaleString('fr-FR')}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {historique && historique.total_pages > 1 && (
          <div className="flex justify-center">
            <Pagination pageActuelle={page} nombrePages={historique.total_pages} onChangerPage={setPage} />
          </div>
        )}
      </div>
    </div>
  );
}
