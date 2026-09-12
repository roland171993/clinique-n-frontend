'use client';
// Formulaire de création/édition d'une taxe — dans une boîte de dialogue
import { useEffect, useState } from 'react';
import {
  Dialogue, DialogueContenu, DialogueTitre, DialogueDescription, DialoguePied,
  Bouton, ChampSaisie, Alerte,
} from '@clinique-n/ui';
import type { Taxe } from '@clinique-n/types';
import { ClientApiError } from '@clinique-n/client-api';
import { useCreerTaxe, useMettreAJourTaxe } from '@/hooks/use-taxes';

interface PropsFormulaireTaxe {
  ouvert: boolean;
  onFermer: () => void;
  taxe?: Taxe | null | undefined;
}

const ETAT_INITIAL = { nom: '', tarif: '', type: 'percentage', est_defaut: false, est_actif: true };

export function FormulaireTaxe({ ouvert, onFermer, taxe }: PropsFormulaireTaxe) {
  const [champs, setChamps] = useState(ETAT_INITIAL);
  const [erreur, setErreur] = useState<string | null>(null);

  const { mutate: creer, isPending: creationEnCours } = useCreerTaxe();
  const { mutate: mettreAJour, isPending: majEnCours } = useMettreAJourTaxe();
  const enCours = creationEnCours || majEnCours;

  useEffect(() => {
    if (ouvert) {
      if (taxe) {
        setChamps({
          nom: taxe.nom,
          tarif: taxe.tarif,
          type: taxe.type,
          est_defaut: taxe.est_defaut,
          est_actif: taxe.est_actif,
        });
      } else {
        setChamps(ETAT_INITIAL);
      }
      setErreur(null);
    }
  }, [ouvert, taxe]);

  async function soumettre(e: React.FormEvent) {
    e.preventDefault();
    setErreur(null);

    if (!champs.nom.trim() || !champs.tarif.trim()) {
      setErreur('Le nom et le tarif sont requis.');
      return;
    }

    const corps = {
      nom: champs.nom.trim(),
      tarif: champs.tarif,
      type: champs.type,
      est_defaut: champs.est_defaut,
      est_actif: champs.est_actif,
    };

    const surSucces = () => onFermer();
    const surErreur = (err: unknown) => {
      setErreur(err instanceof ClientApiError ? err.message : 'Une erreur est survenue.');
    };

    if (taxe) {
      mettreAJour({ id: taxe.id, corps }, { onSuccess: surSucces, onError: surErreur });
    } else {
      creer(corps, { onSuccess: surSucces, onError: surErreur });
    }
  }

  return (
    <Dialogue open={ouvert} onOpenChange={(o: boolean) => !o && onFermer()}>
      <DialogueContenu className="max-w-lg">
        <DialogueTitre>{taxe ? 'Modifier la taxe' : 'Nouvelle taxe'}</DialogueTitre>
        <DialogueDescription>
          {taxe ? `Mise à jour de « ${taxe.nom} »` : 'Ajoutez une taxe applicable aux factures.'}
        </DialogueDescription>

        <form onSubmit={soumettre} className="space-y-4">
          {erreur && <Alerte variante="destructif"><p>{erreur}</p></Alerte>}

          <ChampSaisie
            etiquette="Nom *"
            value={champs.nom}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, nom: e.target.value }))}
            messageAide="ex : TVA"
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <ChampSaisie
              etiquette="Tarif (%) *"
              type="number"
              step="0.01"
              min="0"
              value={champs.tarif}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setChamps((c) => ({ ...c, tarif: e.target.value }))}
              required
            />
            <div>
              <label className="text-sm font-medium">Type</label>
              <select
                value={champs.type}
                onChange={(e) => setChamps((c) => ({ ...c, type: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
              >
                <option value="percentage">Pourcentage</option>
                <option value="fixed">Montant fixe</option>
              </select>
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={champs.est_defaut}
              onChange={(e) => setChamps((c) => ({ ...c, est_defaut: e.target.checked }))}
            />
            Définir comme taxe par défaut
          </label>

          <DialoguePied>
            <Bouton type="button" variante="contour" onClick={onFermer} disabled={enCours}>
              Annuler
            </Bouton>
            <Bouton type="submit" disabled={enCours}>
              {enCours ? 'Enregistrement...' : taxe ? 'Enregistrer' : 'Créer la taxe'}
            </Bouton>
          </DialoguePied>
        </form>
      </DialogueContenu>
    </Dialogue>
  );
}
