'use client';
// Liste des promotions (codes promo) avec TanStack Query + pagination
import { useState } from 'react';
import { useListePromotions, useSupprimerPromotion } from '@/hooks/use-promotions';
import {
  Tableau, EnTeteTableau, RangeeTableau, CelluleTableau,
  Chargement, Alerte, Badge, Pagination, Bouton,
} from '@clinique-n/ui';
import { Pencil, Trash2 } from 'lucide-react';
import type { Promotion } from '@clinique-n/client-api';
import { FormulairePromotion } from './formulaire-promotion';

function formaterDate(date: string | null) {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('fr-FR');
}

export function ListePromotions() {
  const [page, setPage] = useState(1);
  const [promoEnEdition, setPromoEnEdition] = useState<Promotion | null | undefined>(undefined);
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);

  const { data, isLoading, isError } = useListePromotions({ page, per_page: 15 });
  const { mutate: supprimer, isPending: suppressionEnCours } = useSupprimerPromotion();

  function ouvrirCreation() {
    setPromoEnEdition(null);
    setFormulaireOuvert(true);
  }

  function ouvrirEdition(promo: Promotion) {
    setPromoEnEdition(promo);
    setFormulaireOuvert(true);
  }

  function gererSuppression(promo: Promotion) {
    if (window.confirm(`Supprimer définitivement le code promo « ${promo.code} » ?`)) {
      supprimer(promo.id);
    }
  }

  if (isLoading) return <Chargement texte="Chargement des promotions..." />;
  if (isError) return <Alerte variante="destructif"><p>Erreur lors du chargement des promotions.</p></Alerte>;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Bouton onClick={ouvrirCreation}>Nouveau code promo</Bouton>
        <span className="text-sm text-muted-foreground">
          {data?.total ?? 0} promotion(s)
        </span>
      </div>

      <div className="rounded-xl border bg-card overflow-hidden">
        <Tableau>
          <EnTeteTableau>
            <RangeeTableau>
              {['Code', 'Nom', 'Type', 'Valeur', 'Utilisation', 'Validité', 'Statut', 'Actions'].map((col) => (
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
                <CelluleTableau colSpan={8} className="text-center py-12 text-muted-foreground">
                  Aucune promotion trouvée
                </CelluleTableau>
              </RangeeTableau>
            ) : (
              data?.data.map((promo) => (
                <RangeeTableau key={promo.id}>
                  <CelluleTableau className="text-sm font-mono font-semibold">{promo.code}</CelluleTableau>
                  <CelluleTableau className="text-sm">{promo.nom}</CelluleTableau>
                  <CelluleTableau className="text-sm">
                    {promo.type === 'percentage' ? 'Pourcentage' : 'Montant fixe'}
                  </CelluleTableau>
                  <CelluleTableau className="text-sm">
                    {promo.type === 'percentage' ? `${promo.valeur}%` : `${Number(promo.valeur).toLocaleString('fr-FR')} FCFA`}
                  </CelluleTableau>
                  <CelluleTableau className="text-sm">
                    {promo.compteur_utilisation}{promo.limite_utilisation ? ` / ${promo.limite_utilisation}` : ''}
                  </CelluleTableau>
                  <CelluleTableau className="text-xs">
                    {formaterDate(promo.debut_le)} → {formaterDate(promo.expire_le)}
                  </CelluleTableau>
                  <CelluleTableau>
                    <Badge variante={promo.est_actif ? 'succes' : 'destructif'}>
                      {promo.est_actif ? 'Actif' : 'Inactif'}
                    </Badge>
                  </CelluleTableau>
                  <CelluleTableau>
                    <div className="flex items-center gap-1">
                      <Bouton
                        variante="fantome"
                        taille="icone"
                        title="Modifier"
                        onClick={() => ouvrirEdition(promo)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Bouton>
                      <Bouton
                        variante="fantome"
                        taille="icone"
                        title="Supprimer"
                        disabled={suppressionEnCours}
                        onClick={() => gererSuppression(promo)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Bouton>
                    </div>
                  </CelluleTableau>
                </RangeeTableau>
              ))
            )}
          </tbody>
        </Tableau>
      </div>

      {data && data.total_pages > 1 && (
        <div className="flex justify-center">
          <Pagination pageActuelle={page} nombrePages={data.total_pages} onChangerPage={setPage} />
        </div>
      )}

      <FormulairePromotion
        ouvert={formulaireOuvert}
        onFermer={() => setFormulaireOuvert(false)}
        promotion={promoEnEdition}
      />
    </div>
  );
}
