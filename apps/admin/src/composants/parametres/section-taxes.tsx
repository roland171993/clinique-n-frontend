'use client';
// Section Paramètres — gestion des taxes de la plateforme
import { useState } from 'react';
import { useListeTaxes, useDefinirTaxeDefaut, useSupprimerTaxe } from '@/hooks/use-taxes';
import {
  Tableau, EnTeteTableau, RangeeTableau, CelluleTableau,
  Chargement, Alerte, Badge, Bouton,
} from '@clinique-n/ui';
import { Pencil, Star, Trash2 } from 'lucide-react';
import type { Taxe } from '@clinique-n/types';
import { FormulaireTaxe } from './formulaire-taxe';

export function SectionTaxes() {
  const { data, isLoading, isError } = useListeTaxes();
  const { mutate: definirDefaut, isPending: defautEnCours } = useDefinirTaxeDefaut();
  const { mutate: supprimer, isPending: suppressionEnCours } = useSupprimerTaxe();
  const [taxeEnEdition, setTaxeEnEdition] = useState<Taxe | null | undefined>(undefined);
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);

  function ouvrirCreation() {
    setTaxeEnEdition(null);
    setFormulaireOuvert(true);
  }

  function ouvrirEdition(taxe: Taxe) {
    setTaxeEnEdition(taxe);
    setFormulaireOuvert(true);
  }

  function gererSuppression(taxe: Taxe) {
    if (window.confirm(`Supprimer définitivement la taxe « ${taxe.nom} » ?`)) {
      supprimer(taxe.id);
    }
  }

  if (isLoading) return <Chargement texte="Chargement des taxes..." />;
  if (isError) return <Alerte variante="destructif"><p>Erreur lors du chargement des taxes.</p></Alerte>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{data?.length ?? 0} taxe(s) configurée(s)</p>
        <Bouton onClick={ouvrirCreation}>Nouvelle taxe</Bouton>
      </div>

      <div className="rounded-xl border bg-card overflow-hidden">
        <Tableau>
          <EnTeteTableau>
            <RangeeTableau>
              {['Taxe', 'Tarif', 'Type', 'Défaut', 'Statut', 'Actions'].map((col) => (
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
                  Aucune taxe configurée
                </CelluleTableau>
              </RangeeTableau>
            ) : (
              data?.map((taxe) => (
                <RangeeTableau key={taxe.id}>
                  <CelluleTableau className="text-sm font-medium">{taxe.nom}</CelluleTableau>
                  <CelluleTableau className="text-sm">{taxe.tarif}%</CelluleTableau>
                  <CelluleTableau className="text-sm">{taxe.type === 'percentage' ? 'Pourcentage' : 'Fixe'}</CelluleTableau>
                  <CelluleTableau>
                    {taxe.est_defaut ? (
                      <Badge variante="succes">Par défaut</Badge>
                    ) : (
                      <Bouton
                        variante="fantome"
                        taille="petit"
                        disabled={defautEnCours}
                        onClick={() => definirDefaut(taxe.id)}
                      >
                        <Star className="h-3.5 w-3.5 mr-1" /> Définir par défaut
                      </Bouton>
                    )}
                  </CelluleTableau>
                  <CelluleTableau>
                    <Badge variante={taxe.est_actif ? 'succes' : 'destructif'}>{taxe.est_actif ? 'Active' : 'Inactive'}</Badge>
                  </CelluleTableau>
                  <CelluleTableau>
                    <div className="flex items-center gap-1">
                      <Bouton variante="fantome" taille="icone" title="Modifier" onClick={() => ouvrirEdition(taxe)}>
                        <Pencil className="h-4 w-4" />
                      </Bouton>
                      <Bouton
                        variante="fantome"
                        taille="icone"
                        title="Supprimer"
                        disabled={suppressionEnCours}
                        onClick={() => gererSuppression(taxe)}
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

      <FormulaireTaxe ouvert={formulaireOuvert} onFermer={() => setFormulaireOuvert(false)} taxe={taxeEnEdition} />
    </div>
  );
}
