'use client';
// Liste des articles de blog avec TanStack Query + pagination
import { useState } from 'react';
import { useListeArticles, useMettreAJourArticle, useSupprimerArticle } from '@/hooks/use-blog';
import {
  Tableau, EnTeteTableau, RangeeTableau, CelluleTableau,
  Chargement, Alerte, Badge, Pagination, Bouton,
} from '@clinique-n/ui';
import { Pencil, Eye, EyeOff, Trash2 } from 'lucide-react';
import type { ArticleBlog } from '@clinique-n/client-api';
import { FormulaireArticle } from './formulaire-article';

export function ListeArticles() {
  const [page, setPage] = useState(1);
  const [articleEnEdition, setArticleEnEdition] = useState<ArticleBlog | null | undefined>(undefined);
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);

  const { data, isLoading, isError } = useListeArticles({ page, per_page: 15 });
  const { mutate: mettreAJour, isPending: majEnCours } = useMettreAJourArticle();
  const { mutate: supprimer, isPending: suppressionEnCours } = useSupprimerArticle();

  function ouvrirCreation() {
    setArticleEnEdition(null);
    setFormulaireOuvert(true);
  }

  function ouvrirEdition(article: ArticleBlog) {
    setArticleEnEdition(article);
    setFormulaireOuvert(true);
  }

  function gererSuppression(article: ArticleBlog) {
    if (window.confirm(`Supprimer définitivement l'article « ${article.titre} » ?`)) {
      supprimer(article.id);
    }
  }

  if (isLoading) return <Chargement texte="Chargement des articles..." />;
  if (isError) return <Alerte variante="destructif"><p>Erreur lors du chargement des articles.</p></Alerte>;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Bouton onClick={ouvrirCreation}>Nouvel article</Bouton>
        <span className="text-sm text-muted-foreground">
          {data?.total ?? 0} article(s)
        </span>
      </div>

      <div className="rounded-xl border bg-card overflow-hidden">
        <Tableau>
          <EnTeteTableau>
            <RangeeTableau>
              {['Titre', 'Catégorie', 'Auteur', 'Vues', 'Statut', 'Actions'].map((col) => (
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
                  Aucun article trouvé
                </CelluleTableau>
              </RangeeTableau>
            ) : (
              data?.data.map((article) => (
                <RangeeTableau key={article.id}>
                  <CelluleTableau>
                    <div>
                      <p className="text-sm font-medium">{article.titre}</p>
                      <p className="text-xs text-muted-foreground">/{article.identifiant_url}</p>
                    </div>
                  </CelluleTableau>
                  <CelluleTableau className="text-sm">{article.category_name ?? '—'}</CelluleTableau>
                  <CelluleTableau className="text-sm">{article.author_name ?? '—'}</CelluleTableau>
                  <CelluleTableau className="text-sm">{article.vues}</CelluleTableau>
                  <CelluleTableau>
                    <Badge variante={article.est_publie ? 'succes' : 'destructif'}>
                      {article.est_publie ? 'Publié' : 'Brouillon'}
                    </Badge>
                  </CelluleTableau>
                  <CelluleTableau>
                    <div className="flex items-center gap-1">
                      <Bouton
                        variante="fantome"
                        taille="icone"
                        title="Modifier"
                        onClick={() => ouvrirEdition(article)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Bouton>
                      <Bouton
                        variante="fantome"
                        taille="icone"
                        title={article.est_publie ? 'Dépublier' : 'Publier'}
                        disabled={majEnCours}
                        onClick={() =>
                          mettreAJour({ id: article.id, corps: { est_publie: !article.est_publie } })
                        }
                      >
                        {article.est_publie ? (
                          <EyeOff className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <Eye className="h-4 w-4 text-green-600" />
                        )}
                      </Bouton>
                      <Bouton
                        variante="fantome"
                        taille="icone"
                        title="Supprimer"
                        disabled={suppressionEnCours}
                        onClick={() => gererSuppression(article)}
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

      <FormulaireArticle
        ouvert={formulaireOuvert}
        onFermer={() => setFormulaireOuvert(false)}
        article={articleEnEdition}
      />
    </div>
  );
}
