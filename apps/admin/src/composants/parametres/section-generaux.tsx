'use client';
// Section Paramètres — paramètres système génériques clé/valeur (module constante)
import { useState } from 'react';
import { useListeParametres, useMettreAJourParametre } from '@/hooks/use-parametres-generaux';
import { Tableau, EnTeteTableau, RangeeTableau, CelluleTableau, Chargement, Alerte, Badge, Bouton, ChampSaisie } from '@clinique-n/ui';
import { Check, X, Pencil } from 'lucide-react';
import type { ParametreSysteme } from '@clinique-n/types';

export function SectionGeneraux() {
  const { data, isLoading, isError } = useListeParametres();
  const { mutate: mettreAJour, isPending: enCours } = useMettreAJourParametre();
  const [cleEnEdition, setCleEnEdition] = useState<string | null>(null);
  const [valeurBrouillon, setValeurBrouillon] = useState('');

  function ouvrirEdition(parametre: ParametreSysteme) {
    setCleEnEdition(parametre.cle);
    setValeurBrouillon(parametre.valeur == null ? '' : String(parametre.valeur));
  }

  function annuler() {
    setCleEnEdition(null);
    setValeurBrouillon('');
  }

  function enregistrer(cle: string) {
    mettreAJour({ cle, valeur: valeurBrouillon }, { onSuccess: annuler });
  }

  if (isLoading) return <Chargement texte="Chargement des paramètres..." />;
  if (isError) return <Alerte variante="destructif"><p>Erreur lors du chargement des paramètres.</p></Alerte>;

  if (!data || data.length === 0) {
    return (
      <Alerte>
        <p>Aucun paramètre système générique n&apos;est encore configuré côté backend.</p>
      </Alerte>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">{data.length} paramètre(s) système</p>

      <div className="rounded-xl border bg-card overflow-hidden">
        <Tableau>
          <EnTeteTableau>
            <RangeeTableau>
              {['Clé', 'Groupe', 'Valeur', 'Public', 'Actions'].map((col) => (
                <th key={col} className="h-10 px-4 text-left align-middle text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {col}
                </th>
              ))}
            </RangeeTableau>
          </EnTeteTableau>
          <tbody>
            {data.map((parametre) => (
              <RangeeTableau key={parametre.id}>
                <CelluleTableau className="text-sm font-mono">{parametre.cle}</CelluleTableau>
                <CelluleTableau className="text-sm text-muted-foreground">{parametre.groupe ?? '—'}</CelluleTableau>
                <CelluleTableau>
                  {cleEnEdition === parametre.cle ? (
                    <ChampSaisie
                      value={valeurBrouillon}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValeurBrouillon(e.target.value)}
                      className="h-8"
                    />
                  ) : (
                    <span className="text-sm">{parametre.valeur == null ? '—' : String(parametre.valeur)}</span>
                  )}
                </CelluleTableau>
                <CelluleTableau>
                  <Badge variante={parametre.est_public ? 'succes' : 'secondaire'}>
                    {parametre.est_public ? 'Public' : 'Interne'}
                  </Badge>
                </CelluleTableau>
                <CelluleTableau>
                  {cleEnEdition === parametre.cle ? (
                    <div className="flex items-center gap-1">
                      <Bouton variante="fantome" taille="icone" title="Enregistrer" disabled={enCours} onClick={() => enregistrer(parametre.cle)}>
                        <Check className="h-4 w-4 text-green-600" />
                      </Bouton>
                      <Bouton variante="fantome" taille="icone" title="Annuler" disabled={enCours} onClick={annuler}>
                        <X className="h-4 w-4" />
                      </Bouton>
                    </div>
                  ) : (
                    <Bouton variante="fantome" taille="icone" title="Modifier" onClick={() => ouvrirEdition(parametre)}>
                      <Pencil className="h-4 w-4" />
                    </Bouton>
                  )}
                </CelluleTableau>
              </RangeeTableau>
            ))}
          </tbody>
        </Tableau>
      </div>
    </div>
  );
}
