'use client';
// Formulaire de création/édition d'une devise — dans une boîte de dialogue
import { useEffect, useState } from 'react';
import {
  Dialogue, DialogueContenu, DialogueTitre, DialogueDescription, DialoguePied,
  Bouton, ChampSaisie, Alerte,
} from '@clinique-n/ui';
import type { Devise } from '@clinique-n/types';
import { ClientApiError } from '@clinique-n/client-api';
import { useCreerDevise, useMettreAJourDevise } from '@/hooks/use-devises';

interface PropsFormulaireDevise {
  ouvert: boolean;
  onFermer: () => void;
  devise?: Devise | null | undefined;
}

const ETAT_INITIAL = { nom: '', code: '', symbole: '', taux_change: '1', est_defaut: false };

export function FormulaireDevise({ ouvert, onFermer, devise }: PropsFormulaireDevise) {
  const [champs, setChamps] = useState(ETAT_INITIAL);
  const [erreur, setErreur] = useState<string | null>(null);

  const { mutate: creer, isPending: creationEnCours } = useCreerDevise();
  const { mutate: mettreAJour, isPending: majEnCours } = useMettreAJourDevise();
  const enCours = creationEnCours || majEnCours;

  useEffect(() => {
    if (ouvert) {
      if (devise) {
        setChamps({
          nom: devise.nom,
          code: devise.code,
          symbole: devise.symbole,
          taux_change: devise.taux_change,
          est_defaut: devise.est_defaut,
        });
      } else {
        setChamps(ETAT_INITIAL);
      }
      setErreur(null);
    }
  }, [ouvert, devise]);

  async function soumettre(e: React.FormEvent) {
    e.preventDefault();
    setErreur(null);

    if (!champs.nom.trim() || !champs.code.trim() || !champs.symbole.trim()) {
      setErreur('Le nom, le code et le symbole sont requis.');
      return;
    }

    const corps = {
      nom: champs.nom.trim(),
      code: champs.code.trim().toUpperCase(),
      symbole: champs.symbole.trim(),
      taux_change: champs.taux_change || '1',
      est_defaut: champs.est_defaut,
      est_actif: true,
    };

    const surSucces = () => onFermer();
    const surErreur = (err: unknown) => {
      setErreur(err instanceof ClientApiError ? err.message : 'Une erreur est survenue.');
    };

    if (devise) {
      mettreAJour({ id: devise.id, corps }, { onSuccess: surSucces, onError: surErreur });
    } else {
      creer(corps, { onSuccess: surSucces, onError: surErreur });
    }
  }

  return (
    <Dialogue open={ouvert} onOpenChange={(o: boolean) => !o && onFermer()}>
      <DialogueContenu className="max-w-lg">
        <DialogueTitre>{devise ? 'Modifier la devise' : 'Nouvelle devise'}</DialogueTitre>
        <DialogueDescription>
          {devise ? `Mise à jour de « ${devise.nom} »` : 'Ajoutez une devise disponible sur la plateforme.'}
        </DialogueDescription>

        <form onSubmit={soumettre} className="space-y-4">
          {erreur && <Alerte variante="destructif"><p>{erreur}</p></Alerte>}

          <div className="grid grid-cols-2 gap-4">
            <ChampSaisie
              etiquette="Nom *"
              value={champs.nom}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, nom: e.target.value }))}
              required
            />
            <ChampSaisie
              etiquette="Code ISO 4217 *"
              value={champs.code}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, code: e.target.value }))}
              messageAide="ex : XAF, EUR, USD"
              maxLength={5}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <ChampSaisie
              etiquette="Symbole *"
              value={champs.symbole}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, symbole: e.target.value }))}
              messageAide="ex : FCFA, €, $"
              required
            />
            <ChampSaisie
              etiquette="Taux de change (vers devise pivot)"
              type="number"
              step="0.0001"
              min="0"
              value={champs.taux_change}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, taux_change: e.target.value }))}
            />
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={champs.est_defaut}
              onChange={(e) => setChamps((c) => ({ ...c, est_defaut: e.target.checked }))}
            />
            Définir comme devise par défaut
          </label>

          <DialoguePied>
            <Bouton type="button" variante="contour" onClick={onFermer} disabled={enCours}>
              Annuler
            </Bouton>
            <Bouton type="submit" disabled={enCours}>
              {enCours ? 'Enregistrement...' : devise ? 'Enregistrer' : 'Créer la devise'}
            </Bouton>
          </DialoguePied>
        </form>
      </DialogueContenu>
    </Dialogue>
  );
}
