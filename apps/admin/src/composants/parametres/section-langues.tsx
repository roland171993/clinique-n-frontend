'use client';
// Section Paramètres — gestion des langues de la plateforme
import { useState } from 'react';
import { useListeLangues, useDefinirLangueDefaut } from '@/hooks/use-langues';
import {
  Tableau, EnTeteTableau, RangeeTableau, CelluleTableau,
  Chargement, Alerte, Badge, Bouton,
} from '@clinique-n/ui';
import { Pencil, Star } from 'lucide-react';
import type { Langue } from '@clinique-n/types';
import { FormulaireLangue } from './formulaire-langue';

export function SectionLangues() {
  const { data, isLoading, isError } = useListeLangues();
  const { mutate: definirDefaut, isPending: enCours } = useDefinirLangueDefaut();
  const [langueEnEdition, setLangueEnEdition] = useState<Langue | null | undefined>(undefined);
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);

  function ouvrirCreation() {
    setLangueEnEdition(null);
    setFormulaireOuvert(true);
  }

  function ouvrirEdition(langue: Langue) {
    setLangueEnEdition(langue);
    setFormulaireOuvert(true);
  }

  if (isLoading) return <Chargement texte="Chargement des langues..." />;
  if (isError) return <Alerte variante="destructif"><p>Erreur lors du chargement des langues.</p></Alerte>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{data?.length ?? 0} langue(s) configurée(s)</p>
        <Bouton onClick={ouvrirCreation}>Nouvelle langue</Bouton>
      </div>

      <div className="rounded-xl border bg-card overflow-hidden">
        <Tableau>
          <EnTeteTableau>
            <RangeeTableau>
              {['Langue', 'Code', 'Sens', 'Défaut', 'Actions'].map((col) => (
                <th key={col} className="h-10 px-4 text-left align-middle text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {col}
                </th>
              ))}
            </RangeeTableau>
          </EnTeteTableau>
          <tbody>
            {data?.length === 0 ? (
              <RangeeTableau>
                <CelluleTableau colSpan={5} className="text-center py-12 text-muted-foreground">
                  Aucune langue configurée
                </CelluleTableau>
              </RangeeTableau>
            ) : (
              data?.map((langue) => (
                <RangeeTableau key={langue.id}>
                  <CelluleTableau>
                    <span className="mr-1">{langue.drapeau}</span>
                    <span className="text-sm font-medium">{langue.nom}</span>
                    {langue.nom_natif && <span className="text-xs text-muted-foreground"> ({langue.nom_natif})</span>}
                  </CelluleTableau>
                  <CelluleTableau className="text-sm uppercase">{langue.code}</CelluleTableau>
                  <CelluleTableau className="text-sm">{langue.sens_ecriture.toUpperCase()}</CelluleTableau>
                  <CelluleTableau>
                    {langue.est_defaut ? (
                      <Badge variante="succes">Par défaut</Badge>
                    ) : (
                      <Bouton
                        variante="fantome"
                        taille="petit"
                        disabled={enCours}
                        onClick={() => definirDefaut(langue.id)}
                      >
                        <Star className="h-3.5 w-3.5 mr-1" /> Définir par défaut
                      </Bouton>
                    )}
                  </CelluleTableau>
                  <CelluleTableau>
                    <Bouton variante="fantome" taille="icone" title="Modifier" onClick={() => ouvrirEdition(langue)}>
                      <Pencil className="h-4 w-4" />
                    </Bouton>
                  </CelluleTableau>
                </RangeeTableau>
              ))
            )}
          </tbody>
        </Tableau>
      </div>

      <FormulaireLangue ouvert={formulaireOuvert} onFermer={() => setFormulaireOuvert(false)} langue={langueEnEdition} />
    </div>
  );
}
