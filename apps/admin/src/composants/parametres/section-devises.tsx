'use client';
// Section Paramètres — gestion des devises de la plateforme
import { useState } from 'react';
import { useListeDevises, useDefinirDeviseDefaut } from '@/hooks/use-devises';
import {
  Tableau, EnTeteTableau, RangeeTableau, CelluleTableau,
  Chargement, Alerte, Badge, Bouton,
} from '@clinique-n/ui';
import { Pencil, Star } from 'lucide-react';
import type { Devise } from '@clinique-n/types';
import { FormulaireDevise } from './formulaire-devise';

export function SectionDevises() {
  const { data, isLoading, isError } = useListeDevises();
  const { mutate: definirDefaut, isPending: enCours } = useDefinirDeviseDefaut();
  const [deviseEnEdition, setDeviseEnEdition] = useState<Devise | null | undefined>(undefined);
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);

  function ouvrirCreation() {
    setDeviseEnEdition(null);
    setFormulaireOuvert(true);
  }

  function ouvrirEdition(devise: Devise) {
    setDeviseEnEdition(devise);
    setFormulaireOuvert(true);
  }

  if (isLoading) return <Chargement texte="Chargement des devises..." />;
  if (isError) return <Alerte variante="destructif"><p>Erreur lors du chargement des devises.</p></Alerte>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{data?.length ?? 0} devise(s) configurée(s)</p>
        <Bouton onClick={ouvrirCreation}>Nouvelle devise</Bouton>
      </div>

      <div className="rounded-xl border bg-card overflow-hidden">
        <Tableau>
          <EnTeteTableau>
            <RangeeTableau>
              {['Devise', 'Code', 'Symbole', 'Taux de change', 'Défaut', 'Actions'].map((col) => (
                <th key={col} className="h-10 px-4 text-left align-middle text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {col}
                </th>
              ))}
            </RangeeTableau>
          </EnTeteTableau>
          <tbody>
            {data?.length === 0 ? (
              <RangeeTableau>
                <CelluleTableau colSpan={6} className="text-center py-12 text-muted-foreground">
                  Aucune devise configurée
                </CelluleTableau>
              </RangeeTableau>
            ) : (
              data?.map((devise) => (
                <RangeeTableau key={devise.id}>
                  <CelluleTableau className="text-sm font-medium">{devise.nom}</CelluleTableau>
                  <CelluleTableau className="text-sm uppercase">{devise.code}</CelluleTableau>
                  <CelluleTableau className="text-sm">{devise.symbole}</CelluleTableau>
                  <CelluleTableau className="text-sm">{devise.taux_change}</CelluleTableau>
                  <CelluleTableau>
                    {devise.est_defaut ? (
                      <Badge variante="succes">Par défaut</Badge>
                    ) : (
                      <Bouton
                        variante="fantome"
                        taille="petit"
                        disabled={enCours}
                        onClick={() => definirDefaut(devise.id)}
                      >
                        <Star className="h-3.5 w-3.5 mr-1" /> Définir par défaut
                      </Bouton>
                    )}
                  </CelluleTableau>
                  <CelluleTableau>
                    <Bouton variante="fantome" taille="icone" title="Modifier" onClick={() => ouvrirEdition(devise)}>
                      <Pencil className="h-4 w-4" />
                    </Bouton>
                  </CelluleTableau>
                </RangeeTableau>
              ))
            )}
          </tbody>
        </Tableau>
      </div>

      <FormulaireDevise ouvert={formulaireOuvert} onFermer={() => setFormulaireOuvert(false)} devise={deviseEnEdition} />
    </div>
  );
}
