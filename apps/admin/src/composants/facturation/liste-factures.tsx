'use client';
// Liste des factures (vue admin, toutes cliniques) avec résumé de revenus
import { useState } from 'react';
import { useListeFactures, useStatistiquesFacturation, useChangerStatutFacture } from '@/hooks/use-facturation';
import {
  Tableau, EnTeteTableau, RangeeTableau, CelluleTableau,
  Chargement, Alerte, Badge, Pagination, Bouton, StatistiqueCarte,
} from '@clinique-n/ui';
import { Wallet, CircleDollarSign, Clock3, CheckCircle2, XCircle } from 'lucide-react';
import type { Facture, StatutFacture } from '@clinique-n/types';

const LIBELLES_STATUT: Record<StatutFacture, string> = {
  draft: 'Brouillon',
  issued: 'Émise',
  paid: 'Payée',
  cancelled: 'Annulée',
};

const VARIANTES_STATUT: Record<StatutFacture, 'defaut' | 'succes' | 'destructif' | 'avertissement'> = {
  draft: 'defaut',
  issued: 'avertissement',
  paid: 'succes',
  cancelled: 'destructif',
};

function formaterMontant(valeur: string): string {
  const nombre = Number(valeur);
  return `${nombre.toLocaleString('fr-FR', { minimumFractionDigits: 0, maximumFractionDigits: 2 })} XAF`;
}

export function ListeFactures() {
  const [page, setPage] = useState(1);
  const [statut, setStatut] = useState<string | undefined>(undefined);

  const { data, isLoading, isError } = useListeFactures({ page, per_page: 15, statut });
  const { data: stats } = useStatistiquesFacturation();
  const { mutate: changerStatut, isPending: changementEnCours } = useChangerStatutFacture();
  const [idEnCours, setIdEnCours] = useState<number | null>(null);

  function marquerPayee(facture: Facture) {
    if (window.confirm(`Marquer la facture « ${facture.reference} » comme payée ?`)) {
      setIdEnCours(facture.id);
      changerStatut({ id: facture.id, statut: 'paid' }, { onSettled: () => setIdEnCours(null) });
    }
  }

  function emettre(facture: Facture) {
    setIdEnCours(facture.id);
    changerStatut({ id: facture.id, statut: 'issued' }, { onSettled: () => setIdEnCours(null) });
  }

  function annuler(facture: Facture) {
    if (window.confirm(`Annuler la facture « ${facture.reference} » ?`)) {
      setIdEnCours(facture.id);
      changerStatut({ id: facture.id, statut: 'cancelled' }, { onSettled: () => setIdEnCours(null) });
    }
  }

  const totalEnAttente = stats
    ? Object.entries(stats.counts_by_status)
        .filter(([cle]) => cle === 'issued' || cle === 'draft')
        .reduce((acc, [, n]) => acc + n, 0)
    : 0;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatistiqueCarte
          titre="Total facturé (émis)"
          valeur={stats ? `${stats.total_issued.toLocaleString('fr-FR')} XAF` : '—'}
          icone={Wallet}
        />
        <StatistiqueCarte
          titre="Total encaissé"
          valeur={stats ? `${stats.total_paid.toLocaleString('fr-FR')} XAF` : '—'}
          icone={CircleDollarSign}
        />
        <StatistiqueCarte
          titre="Factures en attente"
          valeur={totalEnAttente}
          description="Brouillons + émises non payées"
          icone={Clock3}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <select
          value={statut ?? ''}
          onChange={(e) => { setStatut(e.target.value || undefined); setPage(1); }}
          className="rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
        >
          <option value="">Tous les statuts</option>
          <option value="draft">Brouillon</option>
          <option value="issued">Émise</option>
          <option value="paid">Payée</option>
          <option value="cancelled">Annulée</option>
        </select>
        <span className="text-sm text-muted-foreground">{data?.total ?? 0} facture(s)</span>
      </div>

      {isLoading ? (
        <Chargement texte="Chargement des factures..." />
      ) : isError ? (
        <Alerte variante="destructif"><p>Erreur lors du chargement des factures.</p></Alerte>
      ) : (
        <div className="rounded-xl border bg-card overflow-hidden">
          <Tableau>
            <EnTeteTableau>
              <RangeeTableau>
                {['Référence', 'Patient', 'Montant', 'Statut', 'Échéance', 'Actions'].map((col) => (
                  <th
                    key={col}
                    className="h-10 px-4 text-left align-middle text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                  >
                    {col}
                  </th>
                ))}
              </RangeeTableau>
            </EnTeteTableau>
            <tbody>
              {data?.data.length === 0 ? (
                <RangeeTableau>
                  <CelluleTableau colSpan={6} className="text-center py-12 text-muted-foreground">
                    Aucune facture trouvée
                  </CelluleTableau>
                </RangeeTableau>
              ) : (
                data?.data.map((facture) => (
                  <RangeeTableau key={facture.id}>
                    <CelluleTableau>
                      <p className="text-sm font-medium">{facture.reference}</p>
                      <p className="text-xs text-muted-foreground">RDV #{facture.id_rendez_vous}</p>
                    </CelluleTableau>
                    <CelluleTableau className="text-sm">Patient #{facture.id_patient}</CelluleTableau>
                    <CelluleTableau className="text-sm font-medium">{formaterMontant(facture.total)}</CelluleTableau>
                    <CelluleTableau>
                      <Badge variante={VARIANTES_STATUT[facture.statut]}>{LIBELLES_STATUT[facture.statut]}</Badge>
                    </CelluleTableau>
                    <CelluleTableau className="text-sm">{facture.date_echeance ?? '—'}</CelluleTableau>
                    <CelluleTableau>
                      <div className="flex items-center gap-1">
                        {facture.statut === 'draft' && (
                          <Bouton
                            variante="fantome"
                            taille="icone"
                            title="Émettre"
                            disabled={changementEnCours && idEnCours === facture.id}
                            onClick={() => emettre(facture)}
                          >
                            <Clock3 className="h-4 w-4 text-orange-500" />
                          </Bouton>
                        )}
                        {facture.statut === 'issued' && (
                          <Bouton
                            variante="fantome"
                            taille="icone"
                            title="Marquer comme payée"
                            disabled={changementEnCours && idEnCours === facture.id}
                            onClick={() => marquerPayee(facture)}
                          >
                            <CheckCircle2 className="h-4 w-4 text-green-600" />
                          </Bouton>
                        )}
                        {facture.statut !== 'paid' && facture.statut !== 'cancelled' && (
                          <Bouton
                            variante="fantome"
                            taille="icone"
                            title="Annuler"
                            disabled={changementEnCours && idEnCours === facture.id}
                            onClick={() => annuler(facture)}
                          >
                            <XCircle className="h-4 w-4 text-destructive" />
                          </Bouton>
                        )}
                      </div>
                    </CelluleTableau>
                  </RangeeTableau>
                ))
              )}
            </tbody>
          </Tableau>
        </div>
      )}

      {data && data.total_pages > 1 && (
        <div className="flex justify-center">
          <Pagination pageActuelle={page} nombrePages={data.total_pages} onChangerPage={setPage} />
        </div>
      )}
    </div>
  );
}
