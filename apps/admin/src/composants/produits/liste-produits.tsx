'use client';
// Liste des produits avec TanStack Query + pagination + recherche
import { useState } from 'react';
import {
  useListeProduits, useBasculerActiviteProduit, useSupprimerProduit,
} from '@/hooks/use-produits';
import {
  Tableau, EnTeteTableau, RangeeTableau, CelluleTableau,
  Chargement, Alerte, Badge, Pagination, Bouton,
} from '@clinique-n/ui';
import { Search, Pencil, Power, Trash2 } from 'lucide-react';
import type { ProduitListe } from '@clinique-n/client-api';
import { FormulaireProduit } from './formulaire-produit';

function formaterPrix(prix: string): string {
  return `${Number(prix).toLocaleString('fr-FR', { minimumFractionDigits: 2 })}`;
}

export function ListeProduits() {
  const [page, setPage] = useState(1);
  const [recherche, setRecherche] = useState('');
  const [produitEnEdition, setProduitEnEdition] = useState<ProduitListe | null | undefined>(undefined);
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);

  const { data, isLoading, isError } = useListeProduits({
    page,
    per_page: 15,
    search: recherche || undefined,
  });
  const { mutate: basculerActivite, isPending: basculeEnCours } = useBasculerActiviteProduit();
  const { mutate: supprimer, isPending: suppressionEnCours } = useSupprimerProduit();

  function ouvrirCreation() {
    setProduitEnEdition(null);
    setFormulaireOuvert(true);
  }

  function ouvrirEdition(produit: ProduitListe) {
    setProduitEnEdition(produit);
    setFormulaireOuvert(true);
  }

  function gererSuppression(produit: ProduitListe) {
    if (window.confirm(`Supprimer définitivement le produit « ${produit.nom} » ?`)) {
      supprimer(produit.id);
    }
  }

  if (isLoading) return <Chargement texte="Chargement des produits..." />;
  if (isError) return <Alerte variante="destructif"><p>Erreur lors du chargement des produits.</p></Alerte>;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-2 rounded-lg border bg-background px-3 flex-1 min-w-52">
          <Search className="h-4 w-4 text-muted-foreground shrink-0" />
          <input
            type="search"
            placeholder="Rechercher un produit..."
            value={recherche}
            onChange={(e) => { setRecherche(e.target.value); setPage(1); }}
            className="flex-1 py-2 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <Bouton onClick={ouvrirCreation}>Nouveau produit</Bouton>
        <span className="text-sm text-muted-foreground self-center">
          {data?.total ?? 0} produit(s)
        </span>
      </div>

      <div className="rounded-xl border bg-card overflow-hidden">
        <Tableau>
          <EnTeteTableau>
            <RangeeTableau>
              {['Produit', 'Catégorie', 'Prix', 'Stock', 'Statut', 'Actions'].map((col) => (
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
                  Aucun produit trouvé
                </CelluleTableau>
              </RangeeTableau>
            ) : (
              data?.data.map((produit) => (
                <RangeeTableau key={produit.id}>
                  <CelluleTableau>
                    <div>
                      <p className="text-sm font-medium">{produit.nom}</p>
                      <p className="text-xs text-muted-foreground">
                        #{produit.id} · {produit.identifiant_url}
                      </p>
                    </div>
                  </CelluleTableau>
                  <CelluleTableau className="text-sm">{produit.category_name ?? '—'}</CelluleTableau>
                  <CelluleTableau className="text-sm">
                    {produit.prix_remise ? (
                      <div>
                        <span className="line-through text-muted-foreground mr-1">{formaterPrix(produit.prix)}</span>
                        <span className="font-medium">{formaterPrix(produit.prix_remise)}</span>
                      </div>
                    ) : (
                      formaterPrix(produit.prix)
                    )}
                  </CelluleTableau>
                  <CelluleTableau className="text-sm">{produit.quantite_stock}</CelluleTableau>
                  <CelluleTableau>
                    <Badge variante={produit.est_actif ? 'succes' : 'destructif'}>
                      {produit.est_actif ? 'Actif' : 'Inactif'}
                    </Badge>
                  </CelluleTableau>
                  <CelluleTableau>
                    <div className="flex items-center gap-1">
                      <Bouton
                        variante="fantome"
                        taille="icone"
                        title="Modifier"
                        onClick={() => ouvrirEdition(produit)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Bouton>
                      <Bouton
                        variante="fantome"
                        taille="icone"
                        title={produit.est_actif ? 'Désactiver' : 'Activer'}
                        disabled={basculeEnCours}
                        onClick={() => basculerActivite(produit.id)}
                      >
                        <Power className={produit.est_actif ? 'h-4 w-4 text-green-600' : 'h-4 w-4 text-muted-foreground'} />
                      </Bouton>
                      <Bouton
                        variante="fantome"
                        taille="icone"
                        title="Supprimer"
                        disabled={suppressionEnCours}
                        onClick={() => gererSuppression(produit)}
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

      <FormulaireProduit
        ouvert={formulaireOuvert}
        onFermer={() => setFormulaireOuvert(false)}
        produit={produitEnEdition}
      />
    </div>
  );
}
