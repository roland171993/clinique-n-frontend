'use client';
// Liste des cliniques avec TanStack Query + pagination + recherche
import { useState } from 'react';
import {
  useListeCliniques, useBasculerActiviteClinique, useSupprimerClinique,
} from '@/hooks/use-cliniques';
import {
  Tableau, EnTeteTableau, RangeeTableau, CelluleTableau,
  Chargement, Alerte, Badge, Pagination, Bouton,
} from '@clinique-n/ui';
import { Search, Pencil, Power, Trash2 } from 'lucide-react';
import type { Clinique } from '@clinique-n/client-api';
import { FormulaireClinique } from './formulaire-clinique';

export function ListeCliniques() {
  const [page, setPage] = useState(1);
  const [recherche, setRecherche] = useState('');
  const [cliniqueEnEdition, setCliniqueEnEdition] = useState<Clinique | null | undefined>(undefined);
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);

  const { data, isLoading, isError } = useListeCliniques({
    page,
    per_page: 15,
    search: recherche || undefined,
  });
  const { mutate: basculerActivite, isPending: basculeEnCours } = useBasculerActiviteClinique();
  const { mutate: supprimer, isPending: suppressionEnCours } = useSupprimerClinique();

  function ouvrirCreation() {
    setCliniqueEnEdition(null);
    setFormulaireOuvert(true);
  }

  function ouvrirEdition(clinique: Clinique) {
    setCliniqueEnEdition(clinique);
    setFormulaireOuvert(true);
  }

  function gererSuppression(clinique: Clinique) {
    if (window.confirm(`Supprimer définitivement la clinique « ${clinique.nom} » ?`)) {
      supprimer(clinique.id);
    }
  }

  if (isLoading) return <Chargement texte="Chargement des cliniques..." />;
  if (isError) return <Alerte variante="destructif"><p>Erreur lors du chargement des cliniques.</p></Alerte>;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-2 rounded-lg border bg-background px-3 flex-1 min-w-52">
          <Search className="h-4 w-4 text-muted-foreground shrink-0" />
          <input
            type="search"
            placeholder="Rechercher une clinique..."
            value={recherche}
            onChange={(e) => { setRecherche(e.target.value); setPage(1); }}
            className="flex-1 py-2 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <Bouton onClick={ouvrirCreation}>Nouvelle clinique</Bouton>
        <span className="text-sm text-muted-foreground self-center">
          {data?.total ?? 0} clinique(s)
        </span>
      </div>

      <div className="rounded-xl border bg-card overflow-hidden">
        <Tableau>
          <EnTeteTableau>
            <RangeeTableau>
              {['Clinique', 'Adresse', 'Contact', 'Statut', 'Actions'].map((col) => (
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
                  Aucune clinique trouvée
                </CelluleTableau>
              </RangeeTableau>
            ) : (
              data?.data.map((clinique) => (
                <RangeeTableau key={clinique.id}>
                  <CelluleTableau>
                    <div>
                      <p className="text-sm font-medium">{clinique.nom}</p>
                      <p className="text-xs text-muted-foreground">
                        #{clinique.id} · {clinique.identifiant_url}
                      </p>
                    </div>
                  </CelluleTableau>
                  <CelluleTableau className="text-sm">{clinique.adresse ?? '—'}</CelluleTableau>
                  <CelluleTableau className="text-sm">
                    <div>{clinique.telephone ?? '—'}</div>
                    <div className="text-xs text-muted-foreground">{clinique.courriel ?? ''}</div>
                  </CelluleTableau>
                  <CelluleTableau>
                    <Badge variante={clinique.est_actif ? 'succes' : 'destructif'}>
                      {clinique.est_actif ? 'Active' : 'Inactive'}
                    </Badge>
                  </CelluleTableau>
                  <CelluleTableau>
                    <div className="flex items-center gap-1">
                      <Bouton
                        variante="fantome"
                        taille="icone"
                        title="Modifier"
                        onClick={() => ouvrirEdition(clinique)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Bouton>
                      <Bouton
                        variante="fantome"
                        taille="icone"
                        title={clinique.est_actif ? 'Désactiver' : 'Activer'}
                        disabled={basculeEnCours}
                        onClick={() => basculerActivite(clinique.id)}
                      >
                        <Power className={clinique.est_actif ? 'h-4 w-4 text-green-600' : 'h-4 w-4 text-muted-foreground'} />
                      </Bouton>
                      <Bouton
                        variante="fantome"
                        taille="icone"
                        title="Supprimer"
                        disabled={suppressionEnCours}
                        onClick={() => gererSuppression(clinique)}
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

      <FormulaireClinique
        ouvert={formulaireOuvert}
        onFermer={() => setFormulaireOuvert(false)}
        clinique={cliniqueEnEdition}
      />
    </div>
  );
}
