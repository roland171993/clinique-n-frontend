'use client';
// Liste des médecins avec TanStack Query + pagination + recherche
import { useState } from 'react';
import {
  useListeMedecins, useBasculerDisponibiliteMedecin, useSupprimerMedecin,
} from '@/hooks/use-medecins';
import { useListeCliniques } from '@/hooks/use-cliniques';
import {
  Tableau, EnTeteTableau, RangeeTableau, CelluleTableau,
  Chargement, Alerte, Badge, Pagination, Bouton,
} from '@clinique-n/ui';
import { Pencil, Power, Trash2 } from 'lucide-react';
import type { ProfilMedecin } from '@clinique-n/types';
import { FormulaireMedecin } from './formulaire-medecin';

export function ListeMedecins() {
  const [page, setPage] = useState(1);
  const [medecinEnEdition, setMedecinEnEdition] = useState<ProfilMedecin | null | undefined>(undefined);
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);

  const { data, isLoading, isError } = useListeMedecins({ page, per_page: 15 });
  const { data: cliniques } = useListeCliniques({ page: 1, per_page: 100 });
  const { mutate: basculerDisponibilite, isPending: basculeEnCours } = useBasculerDisponibiliteMedecin();
  const { mutate: supprimer, isPending: suppressionEnCours } = useSupprimerMedecin();

  const nomClinique = (id: number) => cliniques?.data.find((c) => c.id === id)?.nom ?? `Clinique #${id}`;

  function ouvrirCreation() {
    setMedecinEnEdition(null);
    setFormulaireOuvert(true);
  }

  function ouvrirEdition(medecin: ProfilMedecin) {
    setMedecinEnEdition(medecin);
    setFormulaireOuvert(true);
  }

  function gererSuppression(medecin: ProfilMedecin) {
    if (window.confirm(`Supprimer définitivement le profil médecin #${medecin.id} ?`)) {
      supprimer(medecin.id);
    }
  }

  if (isLoading) return <Chargement texte="Chargement des médecins..." />;
  if (isError) return <Alerte variante="destructif"><p>Erreur lors du chargement des médecins.</p></Alerte>;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Bouton onClick={ouvrirCreation}>Nouveau médecin</Bouton>
        <span className="text-sm text-muted-foreground">
          {data?.total ?? 0} médecin(s)
        </span>
      </div>

      <div className="rounded-xl border bg-card overflow-hidden">
        <Tableau>
          <EnTeteTableau>
            <RangeeTableau>
              {['Médecin', 'Clinique', 'Spécialité', 'Expérience', 'Honoraires', 'Disponibilité', 'Actions'].map((col) => (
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
                <CelluleTableau colSpan={7} className="text-center py-12 text-muted-foreground">
                  Aucun médecin trouvé
                </CelluleTableau>
              </RangeeTableau>
            ) : (
              data?.data.map((medecin) => (
                <RangeeTableau key={medecin.id}>
                  <CelluleTableau>
                    <div>
                      <p className="text-sm font-medium">Utilisateur #{medecin.id_utilisateur}</p>
                      <p className="text-xs text-muted-foreground">Profil #{medecin.id}</p>
                    </div>
                  </CelluleTableau>
                  <CelluleTableau className="text-sm">{nomClinique(medecin.id_clinique)}</CelluleTableau>
                  <CelluleTableau className="text-sm">
                    <div>{medecin.specialite ?? '—'}</div>
                    <div className="text-xs text-muted-foreground">{medecin.qualification ?? ''}</div>
                  </CelluleTableau>
                  <CelluleTableau className="text-sm">{medecin.annees_experience} an(s)</CelluleTableau>
                  <CelluleTableau className="text-sm">
                    {Number(medecin.honoraires_consultation).toLocaleString('fr-FR')} FCFA
                  </CelluleTableau>
                  <CelluleTableau>
                    <Badge variante={medecin.est_disponible ? 'succes' : 'destructif'}>
                      {medecin.est_disponible ? 'Disponible' : 'Indisponible'}
                    </Badge>
                  </CelluleTableau>
                  <CelluleTableau>
                    <div className="flex items-center gap-1">
                      <Bouton
                        variante="fantome"
                        taille="icone"
                        title="Modifier"
                        onClick={() => ouvrirEdition(medecin)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Bouton>
                      <Bouton
                        variante="fantome"
                        taille="icone"
                        title={medecin.est_disponible ? 'Marquer indisponible' : 'Marquer disponible'}
                        disabled={basculeEnCours}
                        onClick={() => basculerDisponibilite({ id: medecin.id, estDisponible: !medecin.est_disponible })}
                      >
                        <Power className={medecin.est_disponible ? 'h-4 w-4 text-green-600' : 'h-4 w-4 text-muted-foreground'} />
                      </Bouton>
                      <Bouton
                        variante="fantome"
                        taille="icone"
                        title="Supprimer"
                        disabled={suppressionEnCours}
                        onClick={() => gererSuppression(medecin)}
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

      <FormulaireMedecin
        ouvert={formulaireOuvert}
        onFermer={() => setFormulaireOuvert(false)}
        medecin={medecinEnEdition}
      />
    </div>
  );
}
