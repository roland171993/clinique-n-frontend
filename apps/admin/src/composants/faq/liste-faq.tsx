'use client';
// Liste des FAQs avec TanStack Query + pagination
import { useState } from 'react';
import { useListeFaqs, useMettreAJourFaq, useSupprimerFaq } from '@/hooks/use-faq';
import {
  Tableau, EnTeteTableau, RangeeTableau, CelluleTableau,
  Chargement, Alerte, Badge, Pagination, Bouton,
} from '@clinique-n/ui';
import { Pencil, Power, Trash2 } from 'lucide-react';
import type { QuestionFrequente } from '@clinique-n/client-api';
import { FormulaireFaq } from './formulaire-faq';

export function ListeFaq() {
  const [page, setPage] = useState(1);
  const [faqEnEdition, setFaqEnEdition] = useState<QuestionFrequente | null | undefined>(undefined);
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);

  const { data, isLoading, isError } = useListeFaqs({ page, per_page: 20 });
  const { mutate: mettreAJour, isPending: majEnCours } = useMettreAJourFaq();
  const { mutate: supprimer, isPending: suppressionEnCours } = useSupprimerFaq();

  function ouvrirCreation() {
    setFaqEnEdition(null);
    setFormulaireOuvert(true);
  }

  function ouvrirEdition(faq: QuestionFrequente) {
    setFaqEnEdition(faq);
    setFormulaireOuvert(true);
  }

  function gererSuppression(faq: QuestionFrequente) {
    if (window.confirm(`Supprimer définitivement la question « ${faq.question} » ?`)) {
      supprimer(faq.id);
    }
  }

  if (isLoading) return <Chargement texte="Chargement de la FAQ..." />;
  if (isError) return <Alerte variante="destructif"><p>Erreur lors du chargement de la FAQ.</p></Alerte>;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Bouton onClick={ouvrirCreation}>Nouvelle question</Bouton>
        <span className="text-sm text-muted-foreground">
          {data?.total ?? 0} question(s)
        </span>
      </div>

      <div className="rounded-xl border bg-card overflow-hidden">
        <Tableau>
          <EnTeteTableau>
            <RangeeTableau>
              {['Question', 'Catégorie', 'Ordre', 'Statut', 'Actions'].map((col) => (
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
                <CelluleTableau colSpan={5} className="text-center py-12 text-muted-foreground">
                  Aucune question trouvée
                </CelluleTableau>
              </RangeeTableau>
            ) : (
              data?.data.map((faq) => (
                <RangeeTableau key={faq.id}>
                  <CelluleTableau>
                    <div>
                      <p className="text-sm font-medium">{faq.question}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1">{faq.reponse}</p>
                    </div>
                  </CelluleTableau>
                  <CelluleTableau className="text-sm">{faq.category ?? '—'}</CelluleTableau>
                  <CelluleTableau className="text-sm">{faq.ordre_affichage}</CelluleTableau>
                  <CelluleTableau>
                    <Badge variante={faq.est_actif ? 'succes' : 'destructif'}>
                      {faq.est_actif ? 'Actif' : 'Inactif'}
                    </Badge>
                  </CelluleTableau>
                  <CelluleTableau>
                    <div className="flex items-center gap-1">
                      <Bouton
                        variante="fantome"
                        taille="icone"
                        title="Modifier"
                        onClick={() => ouvrirEdition(faq)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Bouton>
                      <Bouton
                        variante="fantome"
                        taille="icone"
                        title={faq.est_actif ? 'Désactiver' : 'Activer'}
                        disabled={majEnCours}
                        onClick={() => mettreAJour({ id: faq.id, corps: { est_actif: !faq.est_actif } })}
                      >
                        <Power className={faq.est_actif ? 'h-4 w-4 text-green-600' : 'h-4 w-4 text-muted-foreground'} />
                      </Bouton>
                      <Bouton
                        variante="fantome"
                        taille="icone"
                        title="Supprimer"
                        disabled={suppressionEnCours}
                        onClick={() => gererSuppression(faq)}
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

      <FormulaireFaq
        ouvert={formulaireOuvert}
        onFermer={() => setFormulaireOuvert(false)}
        faq={faqEnEdition}
      />
    </div>
  );
}
